import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MOCK_EMPLOYEES, type Employee } from "@/lib/mock-data";

export function useEmployees() {
  return useQuery({
    queryKey: ["employees"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return [...MOCK_EMPLOYEES];
    },
  });
}

export function useCreateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newEmp: Omit<Employee, "id" | "avatarUrl">) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const employee: Employee = {
        ...newEmp,
        id: `E${Math.floor(Math.random() * 900 + 100)}`,
        avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newEmp.name.split(" ")[0]}`,
      };
      MOCK_EMPLOYEES.unshift(employee);
      return employee;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}

export function useUpdateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updates: Partial<Employee> & { id: string }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const index = MOCK_EMPLOYEES.findIndex(e => e.id === updates.id);
      if (index > -1) {
        MOCK_EMPLOYEES[index] = { ...MOCK_EMPLOYEES[index], ...updates };
      }
      return MOCK_EMPLOYEES[index];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}

export function useDeleteEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const index = MOCK_EMPLOYEES.findIndex(e => e.id === id);
      if (index > -1) {
        MOCK_EMPLOYEES.splice(index, 1);
      }
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}
