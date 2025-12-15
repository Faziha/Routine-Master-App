import { Check, Clock, Flame, Pencil, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Meal } from "@shared/schema";
import { cn } from "@/lib/utils";

interface MealCardProps {
  meal: Meal;
  onToggle: (id: string) => void;
  onEdit: (meal: Meal) => void;
  onDelete: (id: string) => void;
}

const mealTypeColors = {
  breakfast: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800",
  lunch: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-800",
  dinner: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800",
  snack: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
};

const mealTypeLabels = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};

export function MealCard({ meal, onToggle, onEdit, onDelete }: MealCardProps) {
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":");
    const h = parseInt(hours);
    const ampm = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  return (
    <Card
      className={cn(
        "group relative p-4 transition-all duration-200 hover-elevate",
        meal.completed && "opacity-60"
      )}
      data-testid={`card-meal-${meal.id}`}
    >
      <div className="flex items-start gap-4">
        <div className="pt-0.5">
          <Checkbox
            checked={meal.completed}
            onCheckedChange={() => onToggle(meal.id)}
            className="h-5 w-5 rounded-full"
            data-testid={`checkbox-meal-${meal.id}`}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              className={cn(
                "font-medium text-base",
                meal.completed && "line-through text-muted-foreground"
              )}
              data-testid={`text-meal-name-${meal.id}`}
            >
              {meal.name}
            </h3>
            <Badge
              variant="outline"
              className={cn("text-xs border", mealTypeColors[meal.mealType as keyof typeof mealTypeColors])}
            >
              {mealTypeLabels[meal.mealType as keyof typeof mealTypeLabels] || meal.mealType}
            </Badge>
          </div>

          <div className="flex items-center gap-4 mt-2 flex-wrap">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span data-testid={`text-meal-time-${meal.id}`}>{formatTime(meal.time)}</span>
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-primary">
              <Flame className="h-3.5 w-3.5" />
              <span data-testid={`text-meal-calories-${meal.id}`}>{meal.calories} kcal</span>
            </div>
          </div>

          {(meal.protein || meal.carbs || meal.fats) && (
            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
              {meal.protein && <span>P: {meal.protein}g</span>}
              {meal.carbs && <span>C: {meal.carbs}g</span>}
              {meal.fats && <span>F: {meal.fats}g</span>}
            </div>
          )}

          {meal.notes && (
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
              {meal.notes}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onEdit(meal)}
            data-testid={`button-edit-meal-${meal.id}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onDelete(meal.id)}
            data-testid={`button-delete-meal-${meal.id}`}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
