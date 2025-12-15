import { type User, type InsertUser, type Task, type InsertTask, type Meal, type InsertMeal } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<InsertTask>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
  
  getMeals(): Promise<Meal[]>;
  getMeal(id: string): Promise<Meal | undefined>;
  createMeal(meal: InsertMeal): Promise<Meal>;
  updateMeal(id: string, meal: Partial<InsertMeal>): Promise<Meal | undefined>;
  deleteMeal(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tasks: Map<string, Task>;
  private meals: Map<string, Meal>;

  constructor() {
    this.users = new Map();
    this.tasks = new Map();
    this.meals = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      id,
      title: insertTask.title,
      description: insertTask.description ?? null,
      time: insertTask.time,
      category: insertTask.category ?? "general",
      priority: insertTask.priority ?? "medium",
      completed: insertTask.completed ?? false,
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: Partial<InsertTask>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updatedTask: Task = {
      ...task,
      ...updates,
    };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  async getMeals(): Promise<Meal[]> {
    return Array.from(this.meals.values());
  }

  async getMeal(id: string): Promise<Meal | undefined> {
    return this.meals.get(id);
  }

  async createMeal(insertMeal: InsertMeal): Promise<Meal> {
    const id = randomUUID();
    const meal: Meal = {
      id,
      name: insertMeal.name,
      mealType: insertMeal.mealType,
      time: insertMeal.time,
      calories: insertMeal.calories,
      protein: insertMeal.protein ?? null,
      carbs: insertMeal.carbs ?? null,
      fats: insertMeal.fats ?? null,
      notes: insertMeal.notes ?? null,
      completed: insertMeal.completed ?? false,
    };
    this.meals.set(id, meal);
    return meal;
  }

  async updateMeal(id: string, updates: Partial<InsertMeal>): Promise<Meal | undefined> {
    const meal = this.meals.get(id);
    if (!meal) return undefined;
    
    const updatedMeal: Meal = {
      ...meal,
      ...updates,
    };
    this.meals.set(id, updatedMeal);
    return updatedMeal;
  }

  async deleteMeal(id: string): Promise<boolean> {
    return this.meals.delete(id);
  }
}

export const storage = new MemStorage();
