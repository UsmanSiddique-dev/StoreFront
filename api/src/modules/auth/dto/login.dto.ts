import { IsEmail, IsISSN, IsNotEmpty, IsString } from "class-validator";



export class LoginDto{
    @IsEmail({},{message:"Please providea valid email address"})
    @IsNotEmpty({message:"Email is reauired"})
    email:string

    @IsString()
    @IsNotEmpty({message:"Password is reauired"})
    password:string
}