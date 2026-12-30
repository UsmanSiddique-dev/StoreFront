

// Jwt Auth Guard

import { Injectable } from "@nestjs/common";
import { ExecutionContext } from "@nestjs/common/interfaces/features/execution-context.interface.js";
import { Reflector } from "@nestjs/core";
import { AuthGuard } from "@nestjs/passport";
import { Observable } from "rxjs/internal/Observable";

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt'){
    constructor(private reflector:Reflector){
        super()
    }

    canActivate(context: ExecutionContext)  {
        return super.canActivate(context)
    }
}