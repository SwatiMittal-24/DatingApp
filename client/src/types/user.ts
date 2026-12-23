export type User = {
    id :string;
    displayName : string,
    email: string,
    token:string,
    imageUrl? : string
}
export type loginCreds ={
    emial:string,
    password : string
}
export type registerCreds ={
    email:string,
    displayName : string,
    password : string
}