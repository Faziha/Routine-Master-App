import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { format } from "date-fns";
import { Plus, CheckCircle2, Flame, ListTodo, UtensilsCrossed, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeToggle } from "@/components/theme-toggle";
import { TaskCard } from "@/components/task-card";
import { MealCard } from "@/components/meal-card";
import { TaskForm } from "@/components/task-form";
import { MealForm } from "@/components/meal-form";
import { StatsCard } from "@/components/stats-card";
import { EmptyState } from "@/components/empty-state";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Task, Meal, InsertTask, InsertMeal } from "@shared/schema";

export default function Home() {
  const [activeTab, setActiveTab] = useState("tasks");
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [mealFormOpen, setMealFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editingMeal, setEditingMeal] = useState<Meal | null>(null);

  const { data: tasks = [], isLoading: tasksLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: meals = [], isLoading: mealsLoading } = useQuery<Meal[]>({
    queryKey: ["/api/meals"],
  });

  const createTaskMutation = useMutation({
    mutationFn: (data: InsertTask) => apiRequest("POST", "/api/tasks", data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/tasks"] }),
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertTask> }) =>
      apiRequest("PATCH", `/api/tasks/${id}`, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/tasks"] }),
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/tasks/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/tasks"] }),
  });

  const createMealMutation = useMutation({
    mutationFn: (data: InsertMeal) => apiRequest("POST", "/api/meals", data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/meals"] }),
  });

  const updateMealMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertMeal> }) =>
      apiRequest("PATCH", `/api/meals/${id}`, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/meals"] }),
  });

  const deleteMealMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/meals/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/meals"] }),
  });

  const handleTaskSubmit = (data: InsertTask) => {
    if (editingTask) {
      updateTaskMutation.mutate({ id: editingTask.id, data });
      setEditingTask(null);
    } else {
      createTaskMutation.mutate(data);
    }
    setTaskFormOpen(false);
  };

  const handleMealSubmit = (data: InsertMeal) => {
    if (editingMeal) {
      updateMealMutation.mutate({ id: editingMeal.id, data });
      setEditingMeal(null);
    } else {
      createMealMutation.mutate(data);
    }
    setMealFormOpen(false);
  };

  const handleToggleTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      updateTaskMutation.mutate({ id, data: { completed: !task.completed } });
    }
  };

  const handleToggleMeal = (id: string) => {
    const meal = meals.find((m) => m.id === id);
    if (meal) {
      updateMealMutation.mutate({ id, data: { completed: !meal.completed } });
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setTaskFormOpen(true);
  };

  const handleEditMeal = (meal: Meal) => {
    setEditingMeal(meal);
    setMealFormOpen(true);
  };

  const sortByTime = <T extends { time: string }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.time.localeCompare(b.time));
  };

  const completedTasks = tasks.filter((t) => t.completed).length;
  const completedMeals = meals.filter((m) => m.completed).length;
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const consumedCalories = meals.filter((m) => m.completed).reduce((sum, m) => sum + m.calories, 0);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent" data-testid="text-app-title">
                Daily Routine
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {format(new Date(), "EEEE, MMMM d, yyyy")}
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatsCard
            title="Tasks Done"
            value={`${completedTasks}/${tasks.length}`}
            icon={<CheckCircle2 className="h-5 w-5 text-primary" />}
            progress={tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0}
          />
          <StatsCard
            title="Meals Done"
            value={`${completedMeals}/${meals.length}`}
            icon={<UtensilsCrossed className="h-5 w-5 text-primary" />}
            progress={meals.length > 0 ? (completedMeals / meals.length) * 100 : 0}
          />
          <StatsCard
            title="Total Calories"
            value={totalCalories}
            subtitle="kcal planned"
            icon={<Flame className="h-5 w-5 text-primary" />}
          />
          <StatsCard
            title="Consumed"
            value={consumedCalories}
            subtitle="kcal eaten"
            icon={<Flame className="h-5 w-5 text-primary" />}
            progress={totalCalories > 0 ? (consumedCalories / totalCalories) * 100 : 0}
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <TabsList>
              <TabsTrigger value="tasks" className="gap-2" data-testid="tab-tasks">
                <ListTodo className="h-4 w-4" />
                Tasks
              </TabsTrigger>
              <TabsTrigger value="meals" className="gap-2" data-testid="tab-meals">
                <UtensilsCrossed className="h-4 w-4" />
                Meals
              </TabsTrigger>
            </TabsList>

            <Button
              onClick={() => activeTab === "tasks" ? setTaskFormOpen(true) : setMealFormOpen(true)}
              data-testid="button-add-item"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add {activeTab === "tasks" ? "Task" : "Meal"}
            </Button>
          </div>

          <TabsContent value="tasks" className="mt-4">
            {tasksLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-24 w-full rounded-lg" />
                ))}
              </div>
            ) : tasks.length === 0 ? (
              <EmptyState
                icon={<ListTodo className="h-10 w-10 text-muted-foreground" />}
                title="No tasks yet"
                description="Start your productive day by adding your first task. Organize your routine and stay on track!"
                actionLabel="Add First Task"
                onAction={() => setTaskFormOpen(true)}
              />
            ) : (
              <ScrollArea className="h-[calc(100vh-400px)]">
                <div className="space-y-3 pr-4">
                  {sortByTime(tasks).map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={handleToggleTask}
                      onEdit={handleEditTask}
                      onDelete={(id) => deleteTaskMutation.mutate(id)}
                    />
                  ))}
                </div>
              </ScrollArea>
            )}
          </TabsContent>

          <TabsContent value="meals" className="mt-4">
            {mealsLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-28 w-full rounded-lg" />
                ))}
              </div>
            ) : meals.length === 0 ? (
              <EmptyState
                icon={<UtensilsCrossed className="h-10 w-10 text-muted-foreground" />}
                title="No meals planned"
                description="Track your weight gain journey by adding meals with calorie counts. Stay consistent with your nutrition goals!"
                actionLabel="Add First Meal"
                onAction={() => setMealFormOpen(true)}
              />
            ) : (
              <ScrollArea className="h-[calc(100vh-400px)]">
                <div className="space-y-3 pr-4">
                  {sortByTime(meals).map((meal) => (
                    <MealCard
                      key={meal.id}
                      meal={meal}
                      onToggle={handleToggleMeal}
                      onEdit={handleEditMeal}
                      onDelete={(id) => deleteMealMutation.mutate(id)}
                    />
                  ))}
                </div>
              </ScrollArea>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <TaskForm
        open={taskFormOpen}
        onClose={() => {
          setTaskFormOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleTaskSubmit}
        task={editingTask}
        isPending={createTaskMutation.isPending || updateTaskMutation.isPending}
      />

      <MealForm
        open={mealFormOpen}
        onClose={() => {
          setMealFormOpen(false);
          setEditingMeal(null);
        }}
        onSubmit={handleMealSubmit}
        meal={editingMeal}
        isPending={createMealMutation.isPending || updateMealMutation.isPending}
      />
    </div>
  );
}
