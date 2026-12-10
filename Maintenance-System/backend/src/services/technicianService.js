import technicianRepository from "../repositories/technicianRepository.js";
import { AppError } from "../errors/AppError.js";
import { translateError } from "../errors/translateError.js";
import { authAdmin } from '../config/firebaseAdmin.js';


const parseId = (value) => {
    const id = Number(value);
    if (!Number.isInteger(id)) {
        throw new AppError("ID inválido", { statusCode: 400, code: "INVALID_ID", field: "id" });
    }
    return id;
};

const ensureEmailAvailable = async (email, currentId = null) => {
    if (!email) return;

    const existing = await technicianRepository.findByEmail(email);
    if (existing && existing.id !== currentId) {
        throw new AppError("E-mail já cadastrado", {
            statusCode: 409,
            code: "EMAIL_ALREADY_IN_USE",
            field: "email",
        });
    }
};

const getTechnicianById = async (id) => {
    const technicianId = parseId(id);

    const technician = await technicianRepository.getId(technicianId);
    if (!technician) {
        throw new AppError("Técnico não encontrado", {
            statusCode: 404,
            code: "TECHNICIAN_NOT_FOUND",
        });
    }
    return technician;
};

const createTechnician = async (data) => {
    await ensureEmailAvailable(data.email);

    let firebaseUser = null;

    try {
        firebaseUser = await authAdmin.createUser({
            email: data.email,
            password: data.password,
        });
        await authAdmin.setCustomUserClaims(firebaseUser.uid, { role: 'technician' });

        const userToSave = {
            uid: firebaseUser.uid,
            name: data.name,
            email: data.email,
            phone: data.phone,
            specialty: data.specialty,
        };

        return await technicianRepository.create(userToSave);

    } catch (error) {
        if (firebaseUser?.uid) {
            try {
                await authAdmin.deleteUser(firebaseUser.uid);
            } catch (delErr) {
                console.error('Falha ao reverter usuário no Firebase:', delErr);
            }
        }
        throw translateError(error);
    }
};

const getAll = async (term) => {
    if (term) {
        return await technicianRepository.search(term);
    }
    return await technicianRepository.getAll();
};

const updateTechnician = async (id, data) => {
    const technicianId = parseId(id);

    const technician = await getTechnicianById(technicianId);
    await ensureEmailAvailable(data.email, technicianId);

    await authAdmin.updateUser(technician.uid, {
        email: data.email,
        password: data.password,
    });
        const userToSave = {
            name: data.name,
            email: data.email,
            phone: data.phone,
            specialty: data.specialty,
        };

    return await technicianRepository.update(technicianId, userToSave);
};

const deleteTechnician = async (id) => {
    const technicianId = parseId(id);

    const technician = await getTechnicianById(technicianId);

    await authAdmin.deleteUser(technician.uid);

    await technicianRepository.deleteTechnician(technicianId);

};

export default {
    getTechnicianById,
    createTechnician,
    getAll,
    updateTechnician,
    deleteTechnician,
};