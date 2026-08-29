import os
import re
import json
import urllib.request
import urllib.error
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

MAX_WORKERS = 16
USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'

def sanitize_filename(name):
    name = re.sub(r'[^a-zA-Z0-9_\-]', '', name.replace(' ', '_'))
    return name

def fetch_json(url):
    req = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
    with urllib.request.urlopen(req) as response:
        data = response.read().decode('utf-8')
    return json.loads(data)

def download_file(url, dest):
    # Cacheo de imágenes: Omite la descarga de imágenes que ya existan localmente con tamaño válido.
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return "cached"
    
    max_retries = 3
    for attempt in range(max_retries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
            with urllib.request.urlopen(req, timeout=10) as response:
                with open(dest, 'wb') as f:
                    f.write(response.read())
            return "downloaded"
        except Exception as e:
            # Limpieza automática de archivos incompletos en caso de error.
            if os.path.exists(dest):
                try:
                    os.remove(dest)
                except:
                    pass
            
            if attempt < max_retries - 1:
                # Reintento automático con exponential backoff
                time.sleep(2 ** attempt)
            else:
                return f"error: {str(e)}"

def process_product(product, root_dir):
    title = product.get('title', 'Sin_Titulo')
    variants = product.get('variants', [])
    
    sku = variants[0].get('sku', '') if variants else ''
    price = variants[0].get('price', '') if variants else ''
    images = [img.get('src', '') for img in product.get('images', [])]
    
    folder_name = sanitize_filename(title)
    if not folder_name:
        folder_name = "Sin_Titulo"
    
    product_dir = os.path.join(root_dir, folder_name)
    os.makedirs(product_dir, exist_ok=True)
    
    product_data = {
        "title": title,
        "sku": sku,
        "price": price
    }
    
    with open(os.path.join(product_dir, 'datos.json'), 'w', encoding='utf-8') as f:
        json.dump(product_data, f, ensure_ascii=False, indent=4)
        
    download_tasks = []
    for i, img_url in enumerate(images):
        if img_url:
            if img_url.startswith('//'):
                img_url = 'https:' + img_url
            img_url_clean = img_url.split('?')[0] if '?' in img_url else img_url
            img_path = os.path.join(product_dir, f'imagen_{i+1}.jpg')
            download_tasks.append((img_url_clean, img_path))
    return download_tasks

if __name__ == "__main__":
    url = "https://vianney.com.mx/products.json?limit=250"
    try:
        start_time = time.time()
        print("Iniciando descarga de productos...")
        data = fetch_json(url)
        products = data.get('products', [])
        print(f"Encontrados {len(products)} productos.")
        
        root_dir = "Catalogo_Vianney"
        os.makedirs(root_dir, exist_ok=True)
        
        all_download_tasks = []
        for product in products:
            tasks = process_product(product, root_dir)
            all_download_tasks.extend(tasks)
        
        total_tasks = len(all_download_tasks)
        if total_tasks == 0:
            print("No hay tareas de descarga.")
            exit()
            
        print(f"Descargando {total_tasks} imágenes en paralelo (Max workers: {MAX_WORKERS})...")
        
        downloaded_count = 0
        cached_count = 0
        error_count = 0
        completed = 0
        
        with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
            futures = {executor.submit(download_file, task[0], task[1]): task for task in all_download_tasks}
            
            for future in as_completed(futures):
                completed += 1
                result = future.result()
                
                if result == "downloaded":
                    downloaded_count += 1
                elif result == "cached":
                    cached_count += 1
                else:
                    error_count += 1
                
                if completed % max(1, total_tasks // 20) == 0 or completed == total_tasks:
                    percent = (completed / total_tasks) * 100
                    print(f"Progreso: {completed}/{total_tasks} ({percent:.1f}%) | Nuevas: {downloaded_count} | Caché: {cached_count} | Errores: {error_count}")
        
        elapsed = time.time() - start_time
        print("\nProceso completado exitosamente.")
        print(f"Tiempo total: {elapsed:.2f} segundos")
        print(f"Total procesadas: {total_tasks}")
        print(f" - Descargadas: {downloaded_count}")
        print(f" - En caché: {cached_count}")
        print(f" - Errores: {error_count}")
        
    except Exception as e:
        print(f"Error general: {e}")
