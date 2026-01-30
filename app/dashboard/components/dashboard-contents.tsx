import { withAuth } from "@/shared/auth/with-auth";
import { LogoutButton } from "../components/logout-button";

export default async function DashboardContents() {

    const response = await withAuth(fetch)("http://localhost:3000/api/user")

    const data = await response.json()
    const user = data.data


    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Dashboard</h1>
                    <LogoutButton />
                </div>

                <div style={styles.content}>
                    <div style={styles.welcomeSection}>
                        <h2 style={styles.welcomeTitle}>Welcome, {user?.name}!</h2>
                        <p style={styles.email}>{user?.email}</p>
                    </div>

                    <div style={styles.infoCard}>
                        <h3 style={styles.infoTitle}>User Information</h3>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>User ID:</span>
                            <span style={styles.infoValue}>{user?.id}</span>
                        </div>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Email:</span>
                            <span style={styles.infoValue}>{user?.email}</span>
                        </div>
                        <div style={styles.infoRow}>
                            <span style={styles.infoLabel}>Name:</span>
                            <span style={styles.infoValue}>{user?.name}</span>
                        </div>
                    </div>

                    <div style={styles.tokenInfo}>
                        <p style={styles.tokenText}>
                            Your access token expires in 15 minutes.
                            <br />
                            The refresh token will automatically renew it when needed.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles: Record<string, React.CSSProperties> = {
    container: {
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: '20px',
    },
    loading: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        fontSize: '18px',
        color: '#666',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        maxWidth: '800px',
        margin: '0 auto',
        overflow: 'hidden',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 30px',
        borderBottom: '1px solid #eee',
    },
    title: {
        margin: 0,
        fontSize: '24px',
        fontWeight: 600,
        color: '#333',
    },
    content: {
        padding: '30px',
    },
    welcomeSection: {
        marginBottom: '30px',
    },
    welcomeTitle: {
        margin: '0 0 8px 0',
        fontSize: '28px',
        fontWeight: 600,
        color: '#333',
    },
    email: {
        margin: 0,
        fontSize: '16px',
        color: '#666',
    },
    infoCard: {
        backgroundColor: '#f9f9f9',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
    },
    infoTitle: {
        margin: '0 0 16px 0',
        fontSize: '18px',
        fontWeight: 600,
        color: '#333',
    },
    infoRow: {
        display: 'flex',
        padding: '8px 0',
        borderBottom: '1px solid #eee',
    },
    infoLabel: {
        width: '100px',
        fontWeight: 500,
        color: '#555',
    },
    infoValue: {
        color: '#333',
    },
    tokenInfo: {
        backgroundColor: '#e3f2fd',
        padding: '16px',
        borderRadius: '8px',
        marginTop: '20px',
    },
    tokenText: {
        margin: 0,
        fontSize: '14px',
        color: '#1565c0',
        lineHeight: 1.6,
    },
};
