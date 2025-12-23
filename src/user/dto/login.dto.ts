import { IsEmail, MaxLength, MinLength } from "class-validator";

/**
 * Dto para el inicio de sesión de un usuario
 * @param {string} email - correo del usuario
 * @param {string} password - contraseña del usuario
 */
export class LoginDto {
    @IsEmail()
    private email: string;
    @MinLength(8)
    @MaxLength(50)
    private password: string;
}