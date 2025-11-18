import * as userService from '../services/user.service.js';
export async function createUser(req, res) {
    const { name, email } = req.body;
    // const name = req.body.name
    // const email = req.body.email
    const user = await userService.createUser({ name, email });
    res.status(201).json(user);
}
export async function getAllUsers(req, res) {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
}
export async function getUserById(req, res) {
    const { id } = req.params;
    const user = await userService.getUserById(Number(id));
    if (!user) {
        return res.status(404).json({ msg: "User não encontrado" });
    }
    res.status(200).json(user);
}
export async function deleteUser(req, res) {
    const { id } = req.params;
    const user = await userService.deleteUser(Number(id));
    if (!user) {
        return res.status(404).json({ msg: "User não encontrado" });
    }
    res.status(200).json({ msg: "User deletado com sucesso" });
}
export async function updateUser(req, res) {
    const { id } = req.params;
    const { name, email } = req.body;
    const user = await userService.updateUser(Number(id), { name, email });
    if (!user) {
        return res.status(404).json({ msg: "User não encontrado" });
    }
    res.status(200).json({ msg: "User atualizado com sucesso" });
}
//# sourceMappingURL=user.controller.js.map