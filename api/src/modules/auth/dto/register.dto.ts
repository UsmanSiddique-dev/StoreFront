import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Please provide a valid Email Address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is Required' })
  @MinLength(8, { message: 'Passowrd must be atleast 8 Characters' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    message:
      'Password must contain atleast one uppercase,one lowercase, one number, and one special character',
  })
  password: string;
  

  @IsOptional()
  @IsString()
  firstName?:string
  @IsOptional()
  @IsString()
  lastname?:string
}
