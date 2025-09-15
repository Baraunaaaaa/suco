import { Injectable } from '@nestjs/common';
import { CreateScenarioDto } from './dto/create-scenario.dto';
import { UpdateScenarioDto } from './dto/update-scenario.dto';
import { CreateScenarioUseCase, DeleteScenarioUseCase, ListScenarioUseCase, UpdateScenarioUseCase } from './use-cases';
import { FindOneScenarioUseCase } from './use-cases/find-one.scenario.use-case';
import { DeleteScenarioRepository } from './repository';

@Injectable()
export class ScenarioService {
  constructor(private readonly createScenarioUseCase: CreateScenarioUseCase,
    private readonly listScenarioUseCase: ListScenarioUseCase,  
    private readonly  findoneScenarioUseCase: FindOneScenarioUseCase, 
    private readonly deleteScenarioUseCase: DeleteScenarioUseCase,
    private readonly updateScenarioUseCase: UpdateScenarioUseCase,

  ) {}

  create(data: CreateScenarioDto) {
    return this.createScenarioUseCase.execute(data);
  }

  findAll() {
    return this.listScenarioUseCase.execute()

  }

  findOne(id: string) {
    return this.findoneScenarioUseCase.execute(id) ;
  }

  update(id: string, data: UpdateScenarioDto) {
    return this.updateScenarioUseCase.execute(id, data);
  }

  remove(id: string) {
    return this.deleteScenarioUseCase.execute(id);
  }
}