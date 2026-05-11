export interface TaskInterface {

    _id?: string;
    title: string;
    description?: string;
    priority: 'high' | 'medium' | 'low';
    status: 'pending' | 'in-progress' | 'done';
    deadline?: Date;
    createdAt?: Date;
}
