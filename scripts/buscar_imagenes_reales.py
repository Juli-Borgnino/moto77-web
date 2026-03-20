#!/usr/bin/env python3
"""
Búsqueda de Imágenes Reales desde Google Images
MOTO77 DISTRIBUIDOR
"""

import json
import time
import requests
from bs4 import BeautifulSoup
from urllib.parse import quote_plus, urlparse
import re

def buscar_imagen_google(query: str) -> str:
    """
    Busca imagen real en Google Images
    """
    try:
        # Limpiar query
        query_limpia = query.replace('*', '').strip()
        search_url = f"https://www.google.com/search?q={quote_plus(query_limpia)}&tbm=isch"
        
        headers = {
            'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
        
        response = requests.get(search_url, headers=headers, timeout=10)
        
        if response.status_code == 200:
            # Buscar URLs de imágenes en el HTML
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Método 1: Buscar en scripts JSON
            scripts = soup.find_all('script')
            for script in scripts:
                if script.string and 'https://' in script.string:
                    # Buscar URLs de imágenes
                    urls = re.findall(r'https://[^"]+\.(?:jpg|jpeg|png|webp)', script.string)
                    if urls:
                        # Filtrar URLs válidas
                        for url in urls:
                            if 'gstatic' not in url and len(url) < 500:
                                return url
            
            # Método 2: Buscar en atributos src
            images = soup.find_all('img')
            for img in images:
                src = img.get('src', '')
                if src.startswith('http') and any(ext in src for ext in ['.jpg', '.jpeg', '.png', '.webp']):
                    if 'logo' not in src.lower() and 'icon' not in src.lower():
                        return src
        
        return None
        
    except Exception as e:
        print(f"⚠️  Error buscando '{query[:40]}': {e}")
        return None

def limpiar_nombre_producto(nombre: str, marca: str) -> str:
    """Genera query de búsqueda optimizada"""
    # Quitar caracteres especiales
    nombre = nombre.replace('*', '').replace('/', ' ')
    
    # Construir query
    if marca and marca != 'Universal':
        query = f"{marca} {nombre} moto repuesto"
    else:
        query = f"{nombre} moto repuesto"
    
    # Limitar longitud
    palabras = query.split()[:6]
    return ' '.join(palabras)

def procesar_productos(input_file: str, output_file: str, limite: int = None):
    """
    Procesa productos y busca imágenes reales
    """
    print("📖 Leyendo products.json...")
    with open(input_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    productos = data['products']
    
    if limite:
        productos = productos[:limite]
        print(f"🔬 MODO PRUEBA: {limite} productos")
    else:
        print(f"🔄 Procesando {len(productos)} productos...")
    
    exitosos = 0
    fallidos = 0
    
    for idx, producto in enumerate(productos):
        nombre = producto.get('name', '')
        marca = producto.get('brand', '')
        codigo = producto.get('codigo', '')
        
        # Generar query
        query = limpiar_nombre_producto(nombre, marca)
        
        print(f"\n[{idx + 1}/{len(productos)}] Buscando: {query[:50]}...")
        
        # Buscar imagen
        imagen_url = buscar_imagen_google(query)
        
        if imagen_url:
            producto['images'] = [imagen_url]
            exitosos += 1
            print(f"  ✅ Encontrada: {imagen_url[:60]}...")
        else:
            # Fallback a placeholder
            producto['images'] = [f"https://placehold.co/400x300/22c55e/white?text={codigo}"]
            fallidos += 1
            print(f"  ⚠️  No encontrada - usando placeholder")
        
        # Delay para no ser bloqueado
        time.sleep(2)  # 2 segundos entre búsquedas
    
    # Guardar
    print("\n💾 Guardando...")
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    
    # Reporte
    print("\n" + "="*70)
    print("📊 REPORTE FINAL")
    print("="*70)
    print(f"✅ Imágenes reales encontradas: {exitosos}/{len(productos)}")
    print(f"⚠️  Fallback a placeholder: {fallidos}/{len(productos)}")
    print(f"📈 Tasa de éxito: {(exitosos/len(productos)*100):.1f}%")
    print("="*70)

if __name__ == "__main__":
    print("""
╔══════════════════════════════════════════════════════════╗
║  🖼️  BÚSQUEDA DE IMÁGENES REALES - GOOGLE IMAGES        ║
╚══════════════════════════════════════════════════════════╝

⚠️  IMPORTANTE:
- Cada producto tarda ~2 segundos (para no ser bloqueado)
- 50 productos = ~2 minutos
- 1850 productos = ~60 minutos

Opciones:
1) PRUEBA (50 productos) - 2 minutos
2) COMPLETO (1850 productos) - 60 minutos
    """)
    
    opcion = input("Elegí (1 o 2): ").strip()
    
    input_file = "src/data/products.json"
    
    if opcion == "1":
        output_file = "src/data/products_PRUEBA.json"
        procesar_productos(input_file, output_file, limite=50)
        print("\n📝 Revisá products_PRUEBA.json")
        print("Si funciona bien, ejecutá opción 2")
    elif opcion == "2":
        output_file = "src/data/products.json"
        procesar_productos(input_file, output_file)
        print("\n✅ ¡Listo! Reiniciá: npm run dev")
    else:
        print("❌ Opción inválida")
