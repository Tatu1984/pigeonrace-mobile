import { useCallback, useState } from "react";
import { Alert } from "react-native";
import { useAuth } from "@/context/AuthContext";

/**
 * The confirm-then-delete flow behind every "Delete account" button.
 *
 * Asks once, with what goes and what stays (the same words as the web page at
 * /delete-account), then calls the server. Nothing is deleted until the
 * destructive button in the alert is tapped. A server refusal, such as the
 * last super admin, is shown as the server worded it.
 */
export function useDeleteAccount() {
  const { deleteAccount } = useAuth();
  const [deleting, setDeleting] = useState(false);

  const run = useCallback(async () => {
    setDeleting(true);
    try {
      await deleteAccount();
      Alert.alert("Account deleted", "Your Pigeon Pulse account and personal data have been deleted.");
    } catch (e: any) {
      Alert.alert(
        "Could not delete account",
        e?.response?.data?.message ?? "Check your connection and try again."
      );
    } finally {
      setDeleting(false);
    }
  }, [deleteAccount]);

  const confirmDelete = useCallback(() => {
    if (deleting) return;
    Alert.alert(
      "Delete your account?",
      "This permanently deletes your account, profile, contact details, bird photos and notes, and signs you out. " +
        "Payment records and published race results are kept as the law and event rules require, but no longer show your name.\n\n" +
        "This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete account", style: "destructive", onPress: run },
      ]
    );
  }, [deleting, run]);

  return { confirmDelete, deleting };
}
