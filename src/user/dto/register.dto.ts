import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

/**
 * Data Transfer Object para el registro de un usuario.
 * @Param name
 */

export class RegisterDto {
    @IsNotEmpty()
    @MinLength(2)
    private username: string;
    private name: string;
    private lastName: string;
    @IsNotEmpty()
    @MinLength(6)
    private password: string;
    @IsEmail()
    private email: string;
}