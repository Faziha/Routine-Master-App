import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Meal, InsertMeal } from "@shared/schema";

const mealFormSchema = z.object({
  name: z.string().min(1, "Meal name is required"),
  mealType: z.string().min(1, "Meal type is required"),
  time: z.string().min(1, "Time is required"),
  calories: z.coerce.number().min(1, "Calories must be at least 1"),
  protein: z.coerce.number().optional(),
  carbs: z.coerce.number().optional(),
  fats: z.coerce.number().optional(),
  notes: z.string().optional(),
  completed: z.boolean().default(false),
});

interface MealFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: InsertMeal) => void;
  meal?: Meal | null;
  isPending?: boolean;
}

export function MealForm({ open, onClose, onSubmit, meal, isPending }: MealFormProps) {
  const form = useForm<z.infer<typeof mealFormSchema>>({
    resolver: zodResolver(mealFormSchema),
    defaultValues: {
      name: "",
      mealType: "breakfast",
      time: "08:00",
      calories: 500,
      protein: undefined,
      carbs: undefined,
      fats: undefined,
      notes: "",
      completed: false,
    },
  });

  useEffect(() => {
    if (open) {
      form.reset({
        name: meal?.name || "",
        mealType: meal?.mealType || "breakfast",
        time: meal?.time || "08:00",
        calories: meal?.calories || 500,
        protein: meal?.protein ?? undefined,
        carbs: meal?.carbs ?? undefined,
        fats: meal?.fats ?? undefined,
        notes: meal?.notes || "",
        completed: meal?.completed || false,
      });
    }
  }, [open, meal, form]);

  const handleSubmit = (data: z.infer<typeof mealFormSchema>) => {
    onSubmit({
      ...data,
      protein: data.protein || null,
      carbs: data.carbs || null,
      fats: data.fats || null,
      notes: data.notes || null,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-meal-form">
        <DialogHeader>
          <DialogTitle data-testid="text-meal-form-title">
            {meal ? "Edit Meal" : "Add New Meal"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meal Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Chicken Rice Bowl..."
                      data-testid="input-meal-name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="mealType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Meal Type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-meal-type">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="breakfast" data-testid="select-item-type-breakfast">Breakfast</SelectItem>
                        <SelectItem value="lunch" data-testid="select-item-type-lunch">Lunch</SelectItem>
                        <SelectItem value="dinner" data-testid="select-item-type-dinner">Dinner</SelectItem>
                        <SelectItem value="snack" data-testid="select-item-type-snack">Snack</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time</FormLabel>
                    <FormControl>
                      <Input
                        type="time"
                        data-testid="input-meal-time"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="calories"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Calories</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="500"
                      data-testid="input-meal-calories"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="protein"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Protein (g)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        data-testid="input-meal-protein"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="carbs"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Carbs (g)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        data-testid="input-meal-carbs"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="fats"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fats (g)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        data-testid="input-meal-fats"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Add any notes..."
                      className="resize-none"
                      data-testid="input-meal-notes"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel-meal">
                Cancel
              </Button>
              <Button type="submit" disabled={isPending} data-testid="button-submit-meal">
                {isPending ? "Saving..." : meal ? "Save Changes" : "Add Meal"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
