import {
  IsEmail,
  IsNotEmpty,
  Matches,
  MinLength,
} from "class-validator";
import { Match } from "./match.decorator";

export class RegisterDto {
  @IsNotEmpty({ message: "Enter your full name." })
  name!: string;

  @IsEmail({}, { message: "Enter a valid email address." })
  email!: string;

  @MinLength(8, { message: "Use at least 8 characters." })
  @Matches(/(?=.*[A-Za-z])(?=.*\d)/, {
    message: "Include at least one letter and one number.",
  })
  password!: string;

  @IsNotEmpty({ message: "Confirm your password." })
  @Match("password", { message: "Passwords do not match." })
  confirmPassword!: string;
}
