import { type ReactElement, type ReactNode } from 'react';
export interface Tab {
    id: string;
    label: ReactNode;
    panel: ReactNode;
}
/**
 * `.x-tabs` over one object's views (an account's projects, its history): one tab stop, the arrow keys, Home and End
 * move and show (automatic activation), and only the shown panel is in the page's order. Uncontrolled, or `value` and
 * `onChange` to keep the choice (in the address).
 */
export declare function Tabs({ label, tabs, value, onChange, }: {
    /** The tab list's accessible name. */
    label: string;
    tabs: readonly Tab[];
    value?: string;
    onChange?: (id: string) => void;
}): ReactElement;
