import { createContext, useContext, useState, type ReactNode } from "react";

/**
 * Shared demo connection state.
 *
 * Administration, Ori (Pyxis's copilot) and the guest classroom all read the same
 * switchboard, so disconnecting a tool in one place is visible everywhere.
 * The state is intentionally in memory: the public demo resets on refresh.
 */
export type ConnectionKey = "hris" | "sso" | "tms" | "documents";

export type ConnectionMeta = {
  name: string;
  category: string;
  detail: string;
  scopes: string;
  access: string;
  tone: string;
  adminLabel: string;
  adminDetail: string;
  inCopilot: boolean;
};

export const CONNECTION_META: Record<ConnectionKey, ConnectionMeta> = {
  hris: {
    name: "HR system",
    category: "HRIS",
    detail: "People, roles, learning record",
    scopes: "worker.read · learning.read",
    access: "Read",
    tone: "bg-sky-500",
    adminLabel: "HRIS · HR system",
    adminDetail: "People and role sync",
    inCopilot: true,
  },
  sso: {
    name: "identity provider",
    category: "Identity",
    detail: "SSO and group membership",
    scopes: "openid · groups.read",
    access: "Read",
    tone: "bg-amber-500",
    adminLabel: "SSO · identity provider",
    adminDetail: "SAML sign-in",
    inCopilot: true,
  },
  tms: {
    name: "operations system",
    category: "Work",
    detail: "Requests and quality checks",
    scopes: "requests.read · checks.write",
    access: "Read + write",
    tone: "bg-emerald-500",
    adminLabel: "Work system · operations",
    adminDetail: "Requests and quality checks · approved changes",
    inCopilot: true,
  },
  documents: {
    name: "document system",
    category: "Guide library",
    detail: "Controlled documents",
    scopes: "documents.read",
    access: "Read",
    tone: "bg-primary",
    adminLabel: "Guide library · document system",
    adminDetail: "Controlled documents and revisions",
    inCopilot: true,
  },
};

/** The order the Copilot uses in its connected-systems panel. */
export const COPILOT_TOOL_KEYS: ConnectionKey[] = ["tms", "hris", "documents", "sso"];

type ConnectionState = Record<ConnectionKey, boolean>;

const DEFAULT_CONNECTIONS: ConnectionState = {
  hris: true,
  sso: true,
  tms: true,
  documents: true,
};

type ConnectionsContextValue = {
  connections: ConnectionState;
  toggleConnection: (key: ConnectionKey) => void;
};

const ConnectionsContext = createContext<ConnectionsContextValue | null>(null);

export function ConnectionsProvider({ children }: { children: ReactNode }) {
  const [connections, setConnections] = useState(DEFAULT_CONNECTIONS);

  const toggleConnection = (key: ConnectionKey) => {
    setConnections((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <ConnectionsContext.Provider value={{ connections, toggleConnection }}>
      {children}
    </ConnectionsContext.Provider>
  );
}

export function useConnections() {
  const value = useContext(ConnectionsContext);
  if (!value) throw new Error("useConnections must be used inside ConnectionsProvider");
  return value;
}
