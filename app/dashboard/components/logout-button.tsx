'use client'

import { useRouter } from 'next/navigation';
import { useAction } from "next-safe-action/hooks"
import { logoutAction } from '../../actions/logout-action';


export const LogoutButton = () => {
    const router = useRouter();

    const { execute: logoutExecute, isPending } = useAction(
        logoutAction,
        {
            onError: error => {
                console.log(error)
            },
            onSuccess: () => {
                router.push('/dashboard')
            },
        },
    );

    const handleLogout = () => {
        logoutExecute()
    }

    return <button
        onClick={handleLogout}
        disabled={isPending}
        style={{
            ...styles.logoutButton,
            opacity: isPending ? 0.7 : 1,
        }}
    >
        {isPending ? 'Logging out...' : 'Logout'}
    </button>
}
const styles: Record<string, React.CSSProperties> = {
    logoutButton: {
        padding: '10px 20px',
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        fontSize: '14px',
        fontWeight: 500,
        cursor: 'pointer',
    },
};
