"use client";

import { Button } from "@/components/ui/Button/Button";
import { useAuth } from "@/lib/auth/AuthContext";
import { useDashboardGuard } from "@/lib/auth/useAuthGuard";
import Image from "next/image";
import styles from "./dashboard.module.scss";

export default function DashboardPage() {
  const { logout } = useAuth();
  const { user, showLoading } = useDashboardGuard();

  // Show loading skeleton while checking auth or redirecting
  if (showLoading) {
    return <DashboardSkeleton />;
  }

  // This should not happen due to auth guard, but adding for safety
  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.welcome}>
          <div className={styles.avatar}>
            <Image
              src={user.avatar}
              alt={`${user.firstName} ${user.lastName}`}
              className={styles.avatarImage}
              width={100}
              height={100}
              priority
            />
          </div>

          <div className={styles.userInfo}>
            <h1 className={styles.title}>Welcome to the Dashboard</h1>
            <p className={styles.greeting}>
              Hello,{" "}
              <strong>
                {user.firstName} {user.lastName}
              </strong>
              ! Great to see you here.
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          onClick={handleLogout}
          className={styles.logoutButton}
          leftIcon={<LogoutIcon />}
        >
          Logout
        </Button>
      </div>

      <div className={styles.content}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Your Profile</h2>
          <div className={styles.profileDetails}>
            <div className={styles.detail}>
              <span className={styles.label}>Name:</span>
              <span className={styles.value}>
                {user.firstName} {user.lastName}
              </span>
            </div>

            <div className={styles.detail}>
              <span className={styles.label}>Email:</span>
              <span className={styles.value}>{user.email}</span>
            </div>

            {user.phone && (
              <div className={styles.detail}>
                <span className={styles.label}>Phone:</span>
                <span className={styles.value} dir="ltr">
                  {formatPhoneDisplay(user.phone)}
                </span>
              </div>
            )}

            <div className={styles.detail}>
              <span className={styles.label}>User ID:</span>
              <span className={styles.value}>{user.id}</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Quick Actions</h2>
          <div className={styles.actions}>
            <Button variant="primary" fullWidth>
              View Profile
            </Button>
            <Button variant="secondary" fullWidth>
              Account Settings
            </Button>
            <Button variant="ghost" fullWidth>
              Help & Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Loading skeleton component for dashboard
 */
function DashboardSkeleton() {
  return (
    <div className={styles.container}>
      <div className={styles.skeleton}>
        <div className={styles.skeletonHeader}>
          <div className={styles.skeletonAvatar} />
          <div className={styles.skeletonText}>
            <div className={styles.skeletonLine} style={{ width: "60%" }} />
            <div className={styles.skeletonLine} style={{ width: "40%" }} />
          </div>
        </div>

        <div className={styles.skeletonContent}>
          <div className={styles.skeletonCard}>
            <div className={styles.skeletonLine} style={{ width: "30%" }} />
            <div className={styles.skeletonLine} style={{ width: "100%" }} />
            <div className={styles.skeletonLine} style={{ width: "80%" }} />
            <div className={styles.skeletonLine} style={{ width: "60%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Logout icon component
 */
function LogoutIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 21 5-5.5L9 10" />
      <path d="M20 12H4" />
    </svg>
  );
}

/**
 * Format phone number for display
 * @param phone - Phone number string
 * @returns Formatted phone number
 */
function formatPhoneDisplay(phone: string): string {
  if (phone.length === 11 && phone.startsWith("09")) {
    return `${phone.slice(0, 4)} ${phone.slice(4, 7)} ${phone.slice(7)}`;
  }
  return phone;
}
