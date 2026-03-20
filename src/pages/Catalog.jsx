import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/catalog/ProductCard';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import productsData from '../data/products.json';
import { trackSearch, trackSearchNoResults, trackFilterUse, trackViewItemList } from '../utils/analytics';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('categoria') || 'todas');
  const [selectedBrand, setSelectedBrand] = useState('todas');
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [showFilters, setShowFilters] = useState(false);
  
  const { products, categories, brands } = productsData;
  
  // Filtrado de productos
  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    
    // Filtro por categoría
    if (selectedCategory !== 'todas') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    
    // Filtro por marca
    if (selectedBrand !== 'todas') {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }
    
    // Filtro por precio
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    
    // Búsqueda por texto
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.tags?.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    return filtered;
  }, [products, selectedCategory, selectedBrand, priceRange, searchTerm]);
  
  // Track search
  useEffect(() => {
    if (searchTerm.length >= 3) {
      const timer = setTimeout(() => {
        if (filteredProducts.length > 0) {
          trackSearch(searchTerm, filteredProducts.length);
        } else {
          trackSearchNoResults(searchTerm);
        }
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [searchTerm, filteredProducts.length]);
  
  // Track product list view
  useEffect(() => {
    if (filteredProducts.length > 0) {
      trackViewItemList(filteredProducts.slice(0, 12), 'Catálogo');
    }
  }, [filteredProducts]);
  
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    trackFilterUse('category', category);
    if (category !== 'todas') {
      setSearchParams({ categoria: category });
    } else {
      setSearchParams({});
    }
  };
  
  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    trackFilterUse('brand', brand);
  };
  
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('todas');
    setSelectedBrand('todas');
    setPriceRange([0, 200000]);
    setSearchParams({});
  };
  
  return (
    <>
      <Helmet>
        <title>Catálogo de Productos - MotoShop</title>
        <meta name="description" content="Explorá nuestro catálogo completo de repuestos y accesorios para motos. Filtrá por categoría, marca y precio." />
      </Helmet>
      
      <div className="bg-secondary-50 min-h-screen py-8">
        <div className="container-custom">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">
              Catálogo de productos
            </h1>
            <p className="text-lg text-secondary-600">
              Encontrá el repuesto perfecto para tu moto
            </p>
          </div>
          
          {/* Search and Filter Toggle */}
          <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-secondary-200">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="search"
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={<Search className="w-5 h-5" />}
                  fullWidth
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                icon={<SlidersHorizontal className="w-5 h-5" />}
                className="md:hidden"
              >
                Filtros
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Filters Sidebar */}
            <aside className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-secondary-200 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-secondary-900">Filtros</h2>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Limpiar
                  </button>
                </div>
                
                {/* Category Filter */}
                <div className="mb-6">
                  <h3 className="font-semibold text-secondary-900 mb-3">Categoría</h3>
                  <div className="space-y-2">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === 'todas'}
                        onChange={() => handleCategoryChange('todas')}
                        className="mr-2"
                      />
                      <span className="text-sm text-secondary-700">Todas</span>
                    </label>
                    {categories.map(cat => (
                      <label key={cat.id} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === cat.id}
                          onChange={() => handleCategoryChange(cat.id)}
                          className="mr-2"
                        />
                        <span className="text-sm text-secondary-700">{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Brand Filter */}
                <div className="mb-6">
                  <h3 className="font-semibold text-secondary-900 mb-3">Marca</h3>
                  <select
                    value={selectedBrand}
                    onChange={(e) => handleBrandChange(e.target.value)}
                    className="w-full px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-200"
                  >
                    <option value="todas">Todas las marcas</option>
                    {brands.map(brand => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>
                
                {/* Price Range */}
                <div>
                  <h3 className="font-semibold text-secondary-900 mb-3">Rango de precio</h3>
                  <div className="space-y-2">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        onChange={() => setPriceRange([0, 200000])}
                        checked={priceRange[0] === 0 && priceRange[1] === 200000}
                        className="mr-2"
                      />
                      <span className="text-sm text-secondary-700">Todos</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        onChange={() => setPriceRange([0, 20000])}
                        className="mr-2"
                      />
                      <span className="text-sm text-secondary-700">Hasta $20.000</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        onChange={() => setPriceRange([20000, 50000])}
                        className="mr-2"
                      />
                      <span className="text-sm text-secondary-700">$20.000 - $50.000</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        onChange={() => setPriceRange([50000, 200000])}
                        className="mr-2"
                      />
                      <span className="text-sm text-secondary-700">Más de $50.000</span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>
            
            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-secondary-600">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
                </p>
              </div>
              
              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-secondary-200">
                  <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <X className="w-10 h-10 text-secondary-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-900 mb-2">
                    No se encontraron productos
                  </h3>
                  <p className="text-secondary-600 mb-6">
                    Probá ajustando los filtros o la búsqueda
                  </p>
                  <Button variant="primary" onClick={clearFilters}>
                    Limpiar filtros
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      index={index}
                      listName="Catálogo"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Catalog;
