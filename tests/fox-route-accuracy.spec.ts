import {test,expect} from '@playwright/test';
import {tasksForDate} from '../src/plannerData';
import {reservesSlot} from '../src/checklistSlots';

test('cat quest preparation exposes dependency and flags disputed intermediate visit',()=>{
 const start=tasksForDate('2011-10-02').find(task=>task.id==='baseline-event-46')!;
 expect(start.text).toContain('Quest 18');expect(start.text).toContain('Quest 20');expect(start.text).toContain('fish');
 const check=tasksForDate('2011-10-12').find(task=>task.id==='fox-cat-progress-check')!;
 expect(check.text).toContain('Conditional');expect(check.text).toContain('Verify');expect(check.reviewWarning).toContain('disagree');
 expect(check.text).toContain('after meeting the cat outside home');expect(check.text).toContain('Let him see');
 expect(check.reviewWarning).toContain('handover also needs a later day');
 expect(start.text).toContain('interact with it');expect(start.text).toContain('later day');
 expect(reservesSlot(check,undefined)).toBe(false);expect(reservesSlot(check,'done')).toBe(true);
 expect(tasksForDate('2011-10-13').find(task=>task.id==='baseline-event-49')?.text).toContain('Red Goldfish');
 expect(tasksForDate('2011-10-20').find(task=>task.id==='baseline-event-50')?.text).toContain('complete the request');
});
