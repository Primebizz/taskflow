import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../Services/task';
import { TaskInterface } from '../../Model/model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-task-card',
  imports: [FormsModule, CommonModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCard {
  @Input() task!: TaskInterface;
  @Output() taskDeleted = new EventEmitter<string>();
  @Output() taskDone = new EventEmitter<string>();

  constructor(private taskService: Task) {}

  markDone() {
    if (!this.task._id) return;
    this.taskService.markDone(this.task._id).subscribe({
      next: () => this.taskDone.emit(this.task._id),
      error: (err) => console.error('Error marking done:', err)
    });
  }

  deleteTask() {
    if (!this.task._id) return;
    this.taskService.deleteTask(this.task._id).subscribe({
      next: () => this.taskDeleted.emit(this.task._id),
      error: (err) => console.error('Error deleting task:', err)
    });
  }

  isOverdue(): boolean {
    if (!this.task.deadline) return false;
    return new Date(this.task.deadline) < new Date() && this.task.status !== 'done';
  }

  formatDeadline(deadline: Date | undefined): string {
    if (!deadline) return 'No deadline';
    const date = new Date(deadline);
    return date.toLocaleDateString('en-NG', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getPriorityLabel(): string {
    const labels = {
      high: '🔴 High',
      medium: '🟡 Medium',
      low: '🟢 Low'
    };
    return labels[this.task.priority];
  }
}
