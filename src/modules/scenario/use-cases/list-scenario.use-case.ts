import { Injectable, Logger } from "@nestjs/common";
import { ListScenarioRepositry } from "../repository/list-scenario.repository";






@Injectable()
export class ListScenarioUseCase {
    constructor(
      private readonly listScenarioRepository: ListScenarioRepositry,
      private readonly logger: Logger,
    ) {}

    async execute(){
        try {
            const scenario = await this.listScenarioRepository.ListScenario();
            this;this.logger.log('Scenario list Successed', ListScenarioUseCase.name);
            return scenario;
        } catch (error) {
            this.logger.error(error);
            throw error;
        }   
    }
} 


    

    



