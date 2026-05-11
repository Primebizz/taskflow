import { Component } from '@angular/core';
import { TaskInterface } from '../../Model/model';
import { Task } from '../../Services/task';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskInput } from '../task-input/task-input';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-task-list',
  imports: [FormsModule, CommonModule, TaskCard, TaskInput],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  tasks: TaskInterface[] = [];
  activeView: 'today' | 'upcoming' | 'done' = 'today';
  isLoading: boolean = false;

  constructor(private taskService: Task) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading = true;
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading tasks:', err);
        this.isLoading = false;
      }
    });
  }

  onTaskAdded(task: TaskInterface) {
    this.tasks.unshift(task);
  }

  onTaskDeleted(id: string | undefined) {
    if (!id) return;
    this.tasks = this.tasks.filter(t => t._id !== id);
  }

  onTaskDone(id: string | undefined) {
    if (!id) return;
    const task = this.tasks.find(t => t._id === id);
    if (task) task.status = 'done';
  }

  getTodayTasks(): TaskInterface[] {
    const today = new Date();
    return this.tasks.filter(task => {
      if (task.status === 'done') return false;
      if (!task.deadline) return true;
      const deadline = new Date(task.deadline);
      return (
        deadline.getDate() === today.getDate() &&
        deadline.getMonth() === today.getMonth() &&
        deadline.getFullYear() === today.getFullYear()
      );
    }).sort((a, b) => {
      const priority = { high: 0, medium: 1, low: 2 };
      return priority[a.priority] - priority[b.priority];
    });
  }

  getUpcomingTasks(): TaskInterface[] {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    return this.tasks.filter(task => {
      if (task.status === 'done') return false;
      if (!task.deadline) return false;
      return new Date(task.deadline) > today;
    }).sort((a, b) => {
      return new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime();
    });
  }

  getDoneTasks(): TaskInterface[] {
    return this.tasks.filter(task => task.status === 'done');
  }

  getActiveTasks(): TaskInterface[] {
    if (this.activeView === 'today') return this.getTodayTasks();
    if (this.activeView === 'upcoming') return this.getUpcomingTasks();
    return this.getDoneTasks();
  }
}
