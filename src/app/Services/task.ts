import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskInterface } from '../Model/model';

@Injectable({
  providedIn: 'root',
})
export class Task {

  private API_URL = 'http://localhost:5000/api/tasks';

  constructor(private http: HttpClient){}

  getTasks(): Observable<TaskInterface[]>{
    return this.http.get<TaskInterface[]>(this.API_URL);
  }

  createTask(task: TaskInterface): Observable<TaskInterface[]>{
    return this.http.post<TaskInterface[]>(this.API_URL, task);
  }

  updateTask(id: string, task: Partial<TaskInterface>): Observable<TaskInterface[]>{
    return this.http.put<TaskInterface[]>(`${this.API_URL}/${id}`, task);
  }

  deleteTask(id: string) : Observable<TaskInterface[]>{
    return this.http.delete<TaskInterface[]>(`${this.API_URL}/${id}`);
  }

  markDone(id: string): Observable<TaskInterface[]>{
    return this.http.put<TaskInterface[]>(`${this.API_URL}/${id}/done`, {});
  }
}
