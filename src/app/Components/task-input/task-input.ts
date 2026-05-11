import { Component, EventEmitter, Output } from '@angular/core';
import { Task } from '../../Services/task';
import { TaskInterface } from '../../Model/model';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-task-input',
  imports: [FormsModule, CommonModule, RouterOutlet],
  templateUrl: './task-input.html',
  styleUrl: './task-input.css',
})
export class TaskInput {

  @Output() taskAdded = new EventEmitter<TaskInterface[]>();

  title: string = '';
  description: string = '';
  priority: 'high' | 'medium' | 'low' = 'medium';
  deadline: string = '';
  showExtras: boolean = false;

  constructor(private taskService: Task) {}

  loadTask(){
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.taskAdded.emit(tasks);
      }
    });
  }

  addTask() {
    
    if (!this.title.trim()) return;

    const newTask: Partial<TaskInterface> = {
      title: this.title.trim(),
      description: this.description.trim(),
      priority: this.priority,
      deadline: this.deadline ? new Date(this.deadline) : undefined
    };

    this.taskService.createTask(newTask as TaskInterface).subscribe({
      next: (tasks) => {
        this.taskAdded.emit(tasks);
        this.resetForm();
        this.loadTask();
      },
      error: (err) => {
        console.error('Error creating task:', err);
      }
    });
  }

  resetForm() {
    this.title = '';
    this.description = '';
    this.priority = 'medium';
    this.deadline = '';
    this.showExtras = false;
  }

  onEnter(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.addTask();
    }
  }
}
