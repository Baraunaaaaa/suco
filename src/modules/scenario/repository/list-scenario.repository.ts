import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/shared/databases/prisma.database";





@Injectable ()
 export class ListScenarioRepositry {
    constructor (private readonly prisma : PrismaService){}
    async ListScenario () {
        const scenario =await this.prisma.scenario.findMany({
    });
    return scenario;
    }
 }
