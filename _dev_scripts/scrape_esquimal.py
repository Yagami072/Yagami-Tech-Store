import requests
from bs4 import BeautifulSoup
import itertools
from urllib.parse import urljoin
import json
import time

def get_odoo_variant_info(session, base_url, product_template_id, product_id, combination):
    # Endpoint JSON-RPC de Odoo para obtener el precio y datos de la variante
    url = urljoin(base_url, '/website_sale/get_combination_info')
    headers = {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)',
        'X-Requested-With': 'XMLHttpRequest'
    }
    payload = {
        "jsonrpc": "2.0",
        "method": "call",
        "params": {
            "product_template_id": product_template_id,
            "product_id": product_id,
            "add_qty": 1,
            "combination": combination,
            "parent_combination": []
        }
    }
    try:
        response = session.post(url, json=payload, headers=headers)
        response.raise_for_status()
        return response.json().get('result', {})
    except Exception as e:
        print(f"Error al obtener variante: {e}")
        return {}

def process_product(session, base_url, product_url):
    print(f"Procesando: {product_url}")
    try:
        response = session.get(product_url)
        response.raise_for_status()
    except Exception as e:
        print(f"Error al cargar producto: {e}")
        return None
    
    soup = BeautifulSoup(response.text, 'html.parser')
    
    # Extraer Título
    titulo_tag = soup.find('h1', itemprop='name')
    titulo = titulo_tag.text.strip() if titulo_tag else "Producto Sin Título"
        
    # Extraer Imágenes
    image_urls = []
    for img in soup.find_all('img', class_='product_detail_img'):
        img_url = img.get('data-zoom-image') or img.get('src')
        if img_url:
            full_url = urljoin(base_url, img_url)
            if full_url not in image_urls:
                image_urls.append(full_url)
                
    # Obtener IDs de Odoo necesarios para el RPC
    try:
        product_template_id = int(soup.find('input', {'name': 'product_template_id'})['value'])
        product_id = int(soup.find('input', {'name': 'product_id'})['value'])
    except Exception:
        print(f"No se encontraron IDs para {titulo}")
        return None
        
    # Extraer variables para combinaciones (Color, Tamaño, etc.)
    variant_inputs = soup.find_all('input', class_='js_variant_change')
    attributes, attribute_names = {}, {}
    
    for input_tag in variant_inputs:
        try:
            val_id = int(input_tag['value'])
            attr_name = input_tag.get('data-attribute_name', 'Desconocido')
            val_name = input_tag.get('data-value_name', 'Desconocido')
            
            if attr_name not in attributes:
                attributes[attr_name] = []
            if val_id not in attributes[attr_name]:
                attributes[attr_name].append(val_id)
            attribute_names[val_id] = val_name
        except:
            continue
            
    # Crear todas las combinaciones posibles
    combinations = list(itertools.product(*list(attributes.values())))
    variantes_formateadas = []
    base_price = "0"
    
    for combo in combinations:
        combo_names = [attribute_names.get(val_id) for val_id in list(combo)]
        variant_info = get_odoo_variant_info(session, base_url, product_template_id, product_id, list(combo))
        
        if variant_info:
            precio_actual = str(variant_info.get('price', 0))
            if base_price == "0": base_price = precio_actual
            nombre_variante = " - ".join(combo_names) if combo_names else "Único"
            
            variantes_formateadas.append({
                "tamaño": nombre_variante,
                "sku": str(variant_info.get('product_id', '')),
                "precio_actual": precio_actual,
                "precio_original": str(variant_info.get('list_price', 0)),
                "peso": "0"
            })
        # Pausa súper importante para que Esquimal no nos bloquee la IP
        time.sleep(0.3) 
        
    return {
        "id": "esq_" + str(product_template_id),
        "title": titulo,
        "sku": str(product_template_id),
        "price": base_price,
        "images": image_urls,
        "isExternal": True,
        "categoria": "Esquimal",
        "etiquetas": ["Esquimal"],
        "body_html": "",
        "variantes": variantes_formateadas
    }

def main():
    base_url = 'https://esquimal.mx'
    session = requests.Session()
    
    print("Obteniendo sitemap de Esquimal...")
    try:
        # Usamos lxml/xml para parsear el sitemap
        soup = BeautifulSoup(session.get(f'{base_url}/sitemap.xml').content, 'xml')
    except:
        soup = BeautifulSoup(session.get(f'{base_url}/sitemap.xml').text, 'html.parser')
        
    # Extraemos URLs válidas de productos
    product_urls = [loc.text.strip() for loc in soup.find_all('loc') if '/shop/' in loc.text and '/shop/category/' not in loc.text and loc.text.strip() != f'{base_url}/shop/']
    
    print(f"Se procesarán {len(product_urls)} productos.")
    
    catalogo_completo = []
    for url in product_urls:
        datos = process_product(session, base_url, url)
        if datos and datos["variantes"]:
            catalogo_completo.append(datos)
            
    # Guardar en archivo JSON
    with open("catalogo_esquimal.json", "w", encoding="utf-8") as f:
        json.dump(catalogo_completo, f, indent=4, ensure_ascii=False)
        
    print("¡Extracción exitosa! Archivo catalogo_esquimal.json generado.")

if __name__ == "__main__":
    main()
