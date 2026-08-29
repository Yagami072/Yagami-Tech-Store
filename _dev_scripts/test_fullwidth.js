let text = "Ｓｅｇｕｎｄａ ｖｉｓｔａ Ｂｅｉｇｅ";
text = text.replace(/[\uFF01-\uFF5E]/g, function(ch) {
    return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
});
console.log(text);
