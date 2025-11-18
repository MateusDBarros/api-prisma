import User from '../entities/user.entity.js';
export async function create(data) {
    return User.create({ data });
}
export async function findAll() {
    return User.findMany();
}
export async function findById(id) {
    return User.findUnique({ where: { id } });
}
export async function remove(id) {
    return User.delete({ where: { id } });
}
export async function update(id, data) {
    return User.update({ where: { id }, data });
}
//# sourceMappingURL=user.repository.js.map