//import {create, findAll, findById} from '../repositories/user.repository.js'
import * as userRepository from '../repositories/user.repository.js'

export async function createUser(data: {name: string, email: string}){
    return await userRepository.create(data)
}

export async function getAllUsers(){
    return await userRepository.findAll()
}

export async function getUserById(id: number){
    return await userRepository.findById(id)
}

export async function deleteUser(id: number) {

    const user = await userRepository.findById(id)

    if (!user) return user
    
    userRepository.remove(id)
    return 200
}

export async function updateUser(id: number, data: {name: string, email: string}) {
    
    const user = await userRepository.findById(id)
    if (!user) return user
    userRepository.update(id, data)
    
    return 200
}
