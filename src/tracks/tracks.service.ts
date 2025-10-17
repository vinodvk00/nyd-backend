import { Injectable } from '@nestjs/common';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';
import axios, { AxiosRequestConfig } from 'axios';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TracksService {
  private readonly togglApiUrl = 'https://api.track.toggl.com/api/v9';
  // private readonly apiToken = process.env.TOGGL_API_TOKEN;

  constructor(private configService: ConfigService) {}

  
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
      const res = await axios.get(`${this.togglApiUrl}/me/time_entries/current`, 
        this.getAxiosConfig()
      )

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


  create(createTrackDto: CreateTrackDto) {
    return 'This action adds a new track';
  }

  findAll() {
    return `This action returns all tracks`;
  }

  findOne(id: number) {
    return `This action returns a #${id} track`;
  }

  update(id: number, updateTrackDto: UpdateTrackDto) {
    return `This action updates a #${id} track`;
  }

  remove(id: number) {
    return `This action removes a #${id} track`;
  }
}
