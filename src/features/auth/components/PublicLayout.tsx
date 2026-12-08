import { Suspense } from "react";
import { Outlet } from "react-router-dom";


export const PublicLayout: React.FC = () => {
    return (
        <div>
            {/* Public layout components (e.g., header, footer) go here */}
            <Suspense  fallback={<div style={{ padding: '1rem', textAlign: 'center' }}>Loading product view...</div>}>
                <Outlet />
            </Suspense>
        </div>
    );
};
