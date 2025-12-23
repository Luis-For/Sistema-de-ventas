export default interface UserRepository<T>{
    registerUser(user:T):boolean;
    findUserByName(userName:string):T;
    findUsersByName(userName:string, maxUsers:number):T;
}