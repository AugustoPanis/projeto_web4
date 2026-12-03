import crypto from 'crypto';
import path from 'path';
import supabase from '../lib/supabase.js';

const BUCKET = 'fotosEquipamentos';

export const uploadFoto = async (file) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const nome = `${crypto.randomUUID()}${ext}`;

    const { error } = await supabase.storage
        .from(BUCKET)
        .upload(nome, file.buffer, { contentType: file.mimetype });

    if (error) throw new Error(error.message);
    return nome;
};

export const getFotoUrl = async (fotoPath) => {
    if (!fotoPath) return null;

    const { data } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(fotoPath, 3600);

    return data?.signedUrl ?? null;
};


export const deleteFoto = async (fotoPath) => {
    if (!fotoPath) return;
    await supabase.storage.from(BUCKET).remove([fotoPath]);
};