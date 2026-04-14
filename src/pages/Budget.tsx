import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useBudgets, useUpsertBudget } from '@/hooks/useBudgets';
import { useTransactions } from '@/hooks/useTransactions';
import { useToast } from '@/hooks/use-toast';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { useMemo } from 'react';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function BudgetPage() {
  const { data: budgets = [], isLoading } = useBudgets();
  const { data: transactions = [] } = useTransactions();
  const upsert = useUpsertBudget();
  const { toast } = useToast();

  const now = new Date();
  const [month, setMonth] = useState(String(now.getMonth() + 1));
  const [year, setYear] = useState(String(now.getFullYear()));
  const [amount, setAmount] = useState('');

  const monthlyExpenses = useMemo(() => {
    const map: Record<string, number> = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      const d = new Date(t.date);
      const key = `${d.getMonth() + 1}-${d.getFullYear()}`;
      map[key] = (map[key] || 0) + Number(t.amount);
    });
    return map;
  }, [transactions]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast({ title: 'Invalid amount', variant: 'destructive' });
      return;
    }
    try {
      await upsert.mutateAsync({ month: parseInt(month), year: parseInt(year), amount: numAmount });
      setAmount('');
      toast({ title: 'Budget saved!' });
    } catch {
      toast({ title: 'Error', description: 'Failed to save budget.', variant: 'destructive' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Budget</h1>
        <p className="text-muted-foreground text-sm mt-1">Set and monitor your monthly budgets</p>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Set Monthly Budget</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 items-end">
            <Select value={month} onValueChange={setMonth}>
              <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
              <SelectContent>
                {MONTHS.map((m, i) => <SelectItem key={i} value={String(i + 1)}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
            <Input type="number" placeholder="Year" value={year} onChange={e => setYear(e.target.value)} className="w-24" min="2000" />
            <Input type="number" placeholder="Budget amount" value={amount} onChange={e => setAmount(e.target.value)} className="w-40" min="0.01" step="0.01" />
            <Button type="submit" disabled={upsert.isPending}>{upsert.isPending ? 'Saving...' : 'Save'}</Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <p className="text-sm text-muted-foreground col-span-full text-center py-6">Loading...</p>
        ) : budgets.length === 0 ? (
          <p className="text-sm text-muted-foreground col-span-full text-center py-6">No budgets set yet.</p>
        ) : (
          budgets.map(b => {
            const spent = monthlyExpenses[`${b.month}-${b.year}`] || 0;
            const budgetAmount = Number(b.amount);
            const percentage = Math.min((spent / budgetAmount) * 100, 100);
            const over = spent > budgetAmount;

            return (
              <Card key={b.id}>
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{MONTHS[b.month - 1]} {b.year}</p>
                    {over ? (
                      <AlertTriangle className="h-4 w-4 text-warning" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-income" />
                    )}
                  </div>
                  <Progress value={percentage} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Spent: <span className={over ? 'text-expense font-semibold' : ''}>${spent.toFixed(2)}</span></span>
                    <span className="text-muted-foreground">Budget: ${budgetAmount.toFixed(2)}</span>
                  </div>
                  {over && (
                    <p className="text-xs text-expense font-medium">Over budget by ${(spent - budgetAmount).toFixed(2)}</p>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
