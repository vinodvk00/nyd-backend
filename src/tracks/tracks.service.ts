import { Injectable } from '@nestjs/common';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';
import axios, { AxiosRequestConfig } from 'axios';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Track } from './entities/track.entity';
import { Project } from './entities/project.entity';

@Injectable()
export class TracksService {
  private readonly togglApiUrl = 'https://api.track.toggl.com/api/v9';
  // private readonly apiToken = process.env.TOGGL_API_TOKEN;

  constructor(
    private configService: ConfigService,
    @InjectRepository(Track)
    private trackRepository: Repository<Track>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  private getAxiosConfig(): AxiosRequestConfig {
    const apiToken = this.configService.get<string>('TOGGL_API_TOKEN');

    if (!apiToken) {
      throw new Error('TOGGL_API_TOKEN environment variable is not set');
    }
    return {
      auth: {
        username: apiToken as string,
        password: 'api_token',
      },
      headers: {
        'Content-Type': 'application/json',
      },
    };
  }

  async getCurrentRunningTask() {
    try {
      const res = await axios.get(
        `${this.togglApiUrl}/me/time_entries/current`,
        this.getAxiosConfig(),
      );

      return res.data;
    } catch (error) {
      console.error('Error fetching current running task:', error.message);
      throw new Error('Failed to fetch current running task');
    }
  }

  async getAllTasks() {
    try {
      const response = await axios.get(
        `${this.togglApiUrl}/me/time_entries`,
        this.getAxiosConfig(),
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch all tasks: ${error.message}`);
    }
  }

  async create(createTrackDto: CreateTrackDto) {
    const track = this.trackRepository.create(createTrackDto);
    return await this.trackRepository.save(track);
  }

  async findAll() {
    return await this.trackRepository.find();
  }

  async findOne(id: number) {
    return await this.trackRepository.findOneBy({ id });
  }

  async update(id: number, updateTrackDto: UpdateTrackDto) {
    return await this.trackRepository.update(id, updateTrackDto);
  }

  async remove(id: number) {
    return await this.trackRepository.delete(id);
  }

  async findByProject(projectName: string) {
    return await this.trackRepository.find({
      where: { projectName },
    });
  }

  async findByDateRange(startDate: Date, endDate: Date) {
    return await this.trackRepository
      .createQueryBuilder('track')
      .where('track.start >= :startDate AND track.start <= :endDate', {
        startDate,
        endDate,
      })
      .getMany();
  }

  async findPaginated(page: number, limit: number) {
    return await this.trackRepository.find({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
  }

  async findOneWithProject(id: number) {
    return await this.trackRepository.findOne({
      where: {id},
      relations: ['project']
    })
  }
}
