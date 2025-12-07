"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useDispatch } from "react-redux";
import { clearUser, setUser } from "@/state/user/userSlice";


export default function ClerkSync() {
  const { user, isSignedIn } = useUser();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isSignedIn && user) {
      dispatch(
        setUser({
          id: user.id,
          name: user.fullName || "",
          email: user.primaryEmailAddress?.emailAddress || "",
          isAdmin: user.publicMetadata?.role === "admin", 
        })
      );
    } else {
      dispatch(clearUser());
    }
  }, [isSignedIn, user, dispatch]);

  return null; 
}
