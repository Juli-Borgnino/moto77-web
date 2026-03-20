#!/usr/bin/env python3
"""
Script de Búsqueda Automática de Imágenes
MOTO77 DISTRIBUIDOR

INSTRUCCIONES:
1. Descarga este archivo
2. Guárdalo en: ~/Escritorio/motorcycle-parts-shop/
3. Ejecuta: python3 buscar_imagenes.py
"""

import json
import time
from urllib.parse import quote_plus

def limpiar_nombre_busqueda(nombre: str, marca: str) -> str:
    """Limpia el nombre para búsqueda"""
    nombre = nombre.replace('*', '').strip()
    
    if marca and marca != 'Universal':
        query = f"{marca} {nombre}"
    else:
        query = f"{nombre}"
    
    return query.strip()

def buscar_imagen_google(query: str) -> str:
    """Genera URL de imagen de Unsplash"""
    try:
        unsplash_query = quote_plus(' '.join(query.split()[0:3]))
        return f"https://source.unsplash.com/400x300/?{unsplash_query},motorcycle,parts"
    except:
        return None

def procesar_productos(json_file: str, output_file: str, max_productos: int = None):
    """Procesa products.json y busca imágenes"""
    
    print("📖 Leyendo products.json...")
    with open(json_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    productos = data['products']
    
    if max_productos:
        productos_procesar = productos[:max_productos]
        print(f"🔬 Procesando {max_productos} productos de prueba...")
    else:
        productos_procesar = productos
        print(f"🔄 Procesando {len(productos)} productos...")
    
    exitosos = 0
    
    for idx, producto in enumerate(productos_procesar):
        nombre = producto.get('name', '')
        marca = producto.get('brand', '')
        
        query = limpiar_nombre_busqueda(nombre, marca)
        imagen_url = buscar_imagen_google(query)
        
        if imagen_url:
            producto['images'] = [imagen_url]
            exitosos += 1
        
        if (idx + 1) % 50 == 0:
            progreso = ((idx + 1) / len(productos_procesar)) * 100
            print(f"✅ {idx + 1}/{len(productos_procesar)} ({progreso:.1f}%)")
        
        time.sleep(0.05)
    
    print("\n💾 Guardando...")
    
    # Actualizar productos en data original
    if max_productos:
        for i in range(max_productos):
            data['products'][i] = productos_procesar[i]
    else:
        data['products'] = productos_procesar
    
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    
    print("\n" + "="*60)
    print("✅ COMPLETADO")
    print("="*60)
    print(f"📦 Productos procesados: {len(productos_procesar)}")
    print(f"🖼️  Imágenes agregadas: {exitosos}")
    print(f"📁 Archivo: {output_file}")
    print("="*60)

if __name__ == "__main__":
    import os
    
    print("""
╔════════════════════════════════════════════════╗
║  🖼️  BUSCADOR DE IMÁGENES - MOTO77            ║
╚════════════════════════════════════════════════╝

1) PRUEBA (50 productos) - 1 minuto
2) COMPLETO (1850 productos) - 5-10 minutos
    """)
    
    opcion = input("Opción (1 o 2): ").strip()
    
    # Rutas relativas al directorio actual
    input_file = "src/data/products.json"
    
    if opcion == "1":
        output_file = "products_PRUEBA.json"
        procesar_productos(input_file, output_file, max_productos=50)
        print("\n📋 Revisá el archivo products_PRUEBA.json")
        print("Si te gusta, ejecutá opción 2 para procesar todo")
    elif opcion == "2":
        output_file = "src/data/products.json"
        procesar_productos(input_file, output_file)
        print("\n✅ ¡Listo! Reiniciá el servidor:")
        print("   npm run dev")
    else:
        print("❌ Opción inválida")
