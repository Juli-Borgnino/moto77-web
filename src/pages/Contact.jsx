import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { validateContactForm } from '../utils/validation';
import { trackFormSubmit } from '../utils/analytics';
import { generateContactURL } from '../utils/whatsapp';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    
    if (validation.isValid) {
      trackFormSubmit('Contacto');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } else {
      setErrors(validation.errors);
    }
  };
  
  return (
    <>
      <Helmet>
        <title>Contacto - MotoShop</title>
        <meta name="description" content="Contactanos para consultas, presupuestos o asesoramiento técnico. Estamos para ayudarte." />
      </Helmet>
      
      <div className="bg-secondary-50 min-h-screen py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">Contactanos</h1>
            <p className="text-lg text-secondary-600">Estamos para ayudarte con lo que necesites</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 border border-secondary-200">
              <h2 className="text-2xl font-bold text-secondary-900 mb-6">Envianos un mensaje</h2>
              
              {submitted && (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 mb-6">
                  ✅ Mensaje enviado correctamente. Te responderemos pronto.
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Nombre completo"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  fullWidth
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  fullWidth
                  required
                />
                <Input
                  label="Teléfono"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  fullWidth
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-1">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className={`w-full px-4 py-2.5 border rounded-lg transition-all ${
                      errors.message ? 'border-red-500' : 'border-secondary-300'
                    }`}
                    required
                  />
                  {errors.message && <span className="text-sm text-red-600">{errors.message}</span>}
                </div>
                <Button type="submit" variant="primary" size="lg" fullWidth icon={<Send />}>
                  Enviar mensaje
                </Button>
              </form>
            </div>
            
            {/* Contact Info */}
            <div>
              <div className="bg-white rounded-2xl p-8 border border-secondary-200 mb-6">
                <h2 className="text-2xl font-bold text-secondary-900 mb-6">Información de contacto</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary-600 mt-1" />
                    <div>
                      <p className="font-medium text-secondary-900">Dirección</p>
                      <p className="text-secondary-600">{import.meta.env.VITE_STORE_ADDRESS}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary-600 mt-1" />
                    <div>
                      <p className="font-medium text-secondary-900">Teléfono</p>
                      <a href={`tel:${import.meta.env.VITE_STORE_PHONE}`} className="text-primary-600 hover:underline">
                        {import.meta.env.VITE_STORE_PHONE}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary-600 mt-1" />
                    <div>
                      <p className="font-medium text-secondary-900">Email</p>
                      <a href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL}`} className="text-primary-600 hover:underline">
                        {import.meta.env.VITE_CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary-600 mt-1" />
                    <div>
                      <p className="font-medium text-secondary-900">Horarios</p>
                      <p className="text-secondary-600">{import.meta.env.VITE_STORE_HOURS}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <a href={generateContactURL()} target="_blank" rel="noopener noreferrer">
                <Button variant="accent" size="lg" fullWidth icon={<MessageCircle />}>
                  Escribinos por WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
