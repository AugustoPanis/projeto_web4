import { api } from './api.js';

function toFormData(equipament) {
  const formData = new FormData();

  Object.entries(equipament).forEach(([key, value]) => {
    if (key === 'photo') return;
    if (value !== null && value !== undefined) formData.append(key, value);
  });

  if (equipament.photo) formData.append('photo', equipament.photo);
  return formData;
}

export const equipmentService = {

  async searchEquipment(search) {
    const query = search ? `?term=${encodeURIComponent(search)}` : '';
    const data = await api.get(`/equipament${query}`);
    return data;
  },

  async loadEquipments() {
    const data = await api.get('/equipament');
    return data;
  },
  async getById(id) {
    const data = await api.get(`/equipament/${id}`);
    return data;
  },
  async createEquipament(equipament) {
    const data = await api.post('/equipament', toFormData(equipament));
    return data;
  },
  async deleteEquipament(id) {
    const data = await api.delete(`/equipament/${id}`);
    return data;
  }, 
    async putEquipament(id, equipament) {
    const data = await api.put(`/equipament/${id}`, toFormData(equipament));
    return data;
  }, 

};