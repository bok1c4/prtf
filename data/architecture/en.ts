import type { GeneralArchitectureId, DiagramNode, Scenario } from "./types";

const node = (kind: string, name: string, detail: string): DiagramNode => ({ kind, name, detail });

export const englishArchitecture: Record<GeneralArchitectureId, Scenario> = {
  web: {
    title: "Booking a training session",
    problem: "The trainer schedules through messages. Clients want to see when they can come in.",
    phases: [
      {
        title: "The client's booking journey",
        caption: "Can I train on Tuesday after work?",
        decisionTitle: "What goes into the first version?",
        decision: "The client picks an available time on their phone. The trainer sees the reservation in the calendar they already use.",
        artifactLabel: "Acceptance criterion",
        artifact: "If there is one spot left at 18:30, at most one client can confirm it.",
        nodes: [
          node("Client", "See the offer", "Find the session type and price on a phone."),
          node("Client", "Choose a time", "The page shows which appointments are available."),
          node("Trainer", "See the reservation", "The booking appears in the trainer's existing calendar."),
          node("Client", "Get confirmation", "The confirmation shows the time and how to cancel."),
        ],
      },
      {
        title: "Sketch the page and booking flow",
        caption: "Four screens we can review before writing code.",
        decisionTitle: "What appears first on a phone?",
        decision: "Show the offer and open times first. Ask for contact details after the client chooses a slot.",
        artifactLabel: "Design",
        artifact: "Mobile wireframe, empty calendar state and confirmation screen.",
        nodes: [
          node("Page", "Offer", "The price and description lead to the booking flow."),
          node("Calendar", "Open slots", "Availability comes from the booking system."),
          node("Form", "Reservation", "Collect the contact information needed for confirmation and cancellation."),
          node("Confirmation", "Review", "The client checks the time, location and contact details."),
        ],
      },
      {
        title: "Connect the site, calendar and notifications",
        caption: "Each component has its own job.",
        decisionTitle: "What can stay in place?",
        decision: "An Astro site can work with an existing booking service. The service owns availability. Confirmation follows a successful booking.",
        artifactLabel: "Integration",
        artifact: "The booking has an ID and a status used to confirm it.",
        nodes: [
          node("Browser", "Website", "Displays the offer and starts booking."),
          node("Integration", "Booking service", "Reserves a time under the availability rules."),
          node("Source", "Calendar", "The trainer sees bookings and cancellations here."),
          node("Notification", "Email confirmation", "Uses the information needed to confirm the appointment."),
        ],
      },
      {
        title: "Test booking on a phone",
        caption: "Expected results for normal use and edge cases.",
        decisionTitle: "What do we try?",
        decision: "Book and cancel a session. Then simulate two people choosing the last available spot.",
        artifactLabel: "Release criterion",
        artifact: "Every confirmation corresponds to a committed reservation.",
        nodes: [
          node("Test", "Free slot", "A client books an available time."),
          node("Test", "Two requests", "Two clients choose the last spot."),
          node("Test", "Cancellation", "The time becomes available again."),
          node("Check", "Confirmations", "Match each confirmation to the calendar."),
        ],
        tests: ["A booking appears for the available slot.", "Only one client gets the last spot.", "A cancelled slot becomes available."],
      },
    ],
    edgeCases: [
      {
        label: "Two clients, one slot",
        input: "Ana and Marko both see 18:30 as open and click Book before the calendar refreshes.",
        rule: "For predefined single-capacity slots, the active reservations table has a unique constraint on slot_id. The API attempts the insert directly and the database accepts one. Confirmation starts after the transaction commits.",
        check: "Send two requests concurrently. Verify one active reservation and a clear next step for the second client.",
        bookingRace: true,
        code: "INSERT INTO active_reservations (slot_id, client_id)\nVALUES ($1, $2)\nON CONFLICT (slot_id) DO NOTHING\nRETURNING id;",
        source: "https://www.postgresql.org/docs/current/sql-insert.html",
      },
      {
        label: "A retry after losing the connection",
        input: "The database accepts the booking, but the client's phone disconnects before the response arrives.",
        rule: "The client repeats the request with the same idempotency key. We save the key and reservation ID in the same transaction. The retry returns the existing booking.",
        check: "Drop the response after the commit, retry and verify that both attempts resolve to one reservation ID.",
        rows: [
          ["First attempt", "The reservation was saved. The response did not arrive.", "attention"],
          ["Retry", "The existing confirmed appointment is returned.", "ok"],
          ["Database", "One reservation ID and one row.", "ok"],
        ],
      },
    ],
    diagrams: [
      { title: "Booking data", caption: "What passes from the browser to the confirmation.", steps: [
        ["Browser", "Selected time and client contact details"], ["Booking service", "Active reservation ID"], ["Confirmation", "Time, location and contact"],
      ], note: "A committed booking triggers confirmation. Card details and other unnecessary data stay outside this flow." },
      { title: "Client and trainer", caption: "Two roles on the same schedule.", steps: [
        ["Client", "Sees available times and their own booking"], ["Booking service", "Checks availability and state"], ["Trainer", "Manages the schedule and cancellations"],
      ], note: "The public page shows availability. Who booked other times is only visible to the trainer." },
      { title: "Calendar unavailable", caption: "From an interrupted request to a retry.", steps: [
        ["Request", "The client chooses a slot"], ["Failure", "The service cannot verify availability"], ["Recovery", "Retry using the same attempt key"],
      ], note: "The client sees a temporary error. When the service returns, a status check establishes whether the booking already exists." },
    ],
  },
  app: {
    title: "A portal for a computer repair shop",
    problem: "Customers call for a status update. The technician repeats the same information throughout the day.",
    phases: [
      {
        title: "A work order from intake to pickup",
        caption: "Identify the roles and what each needs to see.",
        decisionTitle: "Where does work get stuck?",
        decision: "The customer needs the quote and status. The shop needs a queue and a record of approvals.",
        artifactLabel: "Acceptance criterion",
        artifact: "A customer can approve a quote and see when a device is ready.",
        nodes: [
          node("Intake", "Open the order", "Record the device and reported issue."),
          node("Technician", "Record diagnosis", "Add the proposed repair and price."),
          node("Customer", "Approve the quote", "View and approve the offer through their own access."),
          node("Shop", "Notify for pickup", "A status update triggers the notification."),
        ],
      },
      {
        title: "Order states and access by role",
        caption: "Separate the customer's view from the shop's workspace.",
        decisionTitle: "What do we design first?",
        decision: "Agree on when an order changes state, and who can make each change.",
        artifactLabel: "Design",
        artifact: "Shop and customer wireframes, with a permissions matrix.",
        nodes: [
          node("State", "Received", "An order waits for diagnosis."),
          node("State", "Awaiting approval", "The customer sees the price and next step."),
          node("State", "In progress", "The technician sees and records the work."),
          node("State", "Ready", "The customer can see pickup information."),
        ],
      },
      {
        title: "One application and one database",
        caption: "A starting point for a team that shares one queue.",
        decisionTitle: "When do we separate a service?",
        decision: "One application owns the order rules and PostgreSQL database. Notifications can move to a background worker if retries or load justify it.",
        artifactLabel: "Integration",
        artifact: "History records who changed each order and when.",
        nodes: [
          node("Users", "Portal", "The customer and technician use different views."),
          node("Application", "Order rules", "Checks permissions and allowed state transitions."),
          node("Data", "PostgreSQL", "Stores the order, history and quote version."),
          node("Event", "Notification", "Sends a message when the order is ready."),
        ],
      },
      {
        title: "Test access and quote changes",
        caption: "Review what can happen after the first approval.",
        decisionTitle: "What do we check?",
        decision: "Try opening someone else's order, changing an approved price and processing a notification twice.",
        artifactLabel: "Release criterion",
        artifact: "Customers only see their orders and every approved price has a history.",
        nodes: [
          node("Test", "Another order", "A customer cannot open another customer's order."),
          node("Test", "New price", "A changed quote needs fresh approval."),
          node("Test", "Repeated event", "The same job must not cause a duplicate notification."),
          node("Check", "History", "The shop can see both the previous and current quotes."),
        ],
        tests: ["The other customer's order is inaccessible.", "A revised price needs fresh approval.", "The simulated provider accepts one notification."],
      },
    ],
    edgeCases: [
      {
        label: "Approving an old price",
        input: "The customer opens a quote for RSD 5,000. While their page is open, the shop changes it to RSD 6,000.",
        rule: "The customer submits the version they saw. Approval succeeds only if that version is current and the quote is still awaiting approval.",
        check: "Submit approval for version 1 after saving version 2. Verify that the order still waits for approval and the page shows the new price.",
        rows: [
          ["Open quote", "Version 1 · RSD 5,000", ""],
          ["Stale approval", "The quote changed. Review the new price.", "attention"],
          ["Order", "Version 2 · RSD 6,000 · Awaiting approval", "ok"],
        ],
      },
      {
        label: "The same event arrives twice",
        input: "The notification worker receives the event for the same ready-to-collect device twice.",
        rule: "We save the order status and event in one transaction. A retry uses the same event ID. If the notification provider supports deduplication, we send the same key to it.",
        check: "Deliver the same event twice to a test provider that supports request keys. Verify one accepted message and test recovery separately.",
        rows: [
          ["First attempt", "The notification was logged and accepted.", "ok"],
          ["Repeated event", "The worker recognizes the same event ID.", "attention"],
          ["Test provider", "One message for this event.", "ok"],
        ],
      },
    ],
    diagrams: [
      { title: "Order data and history", caption: "What changes when the shop revises a price.", steps: [
        ["Order", "Device and diagnosis"], ["Quote", "Price and version"], ["History", "Changes and recorded approvals"],
      ], note: "The record retains the version approved by the customer. A new price gets a new version." },
      { title: "Customer, technician and intake", caption: "Who sees each detail and who can change it.", steps: [
        ["Customer", "Views their order and approves the current quote"], ["Technician", "Updates diagnosis and progress"], ["Intake", "Opens an order and updates contact details"],
      ], note: "The application checks both role and access to the specific order on each request." },
      { title: "A delayed notification", caption: "The order stays ready when email delivery stalls.", steps: [
        ["Application", "Persists the status and event"], ["Job queue", "Waits for a retry"], ["Shop", "Sees the order and delivery status"],
      ], note: "Order state and notification delivery are separate. A retry carries the same event ID." },
    ],
  },
  ai: {
    title: "Drafting customer support replies",
    problem: "An agent opens several tools to find an order and the rule for returning it.",
    phases: [
      {
        title: "Turn one task into a pilot",
        caption: "Start with a question, the governing policy and the point where the agent decides.",
        decisionTitle: "Which request comes first?",
        decision: "Watch how an agent handles a return request today. Record their sources and what happens if information is missing.",
        artifactLabel: "Acceptance criterion",
        artifact: "The agent gets a reviewable draft and decides what to send.",
        nodes: [
          node("Input", "Return question", "Start with a sample of approved questions."),
          node("Data", "Order status", "The existing system supplies only the allowed fields."),
          node("Policy", "Returns rules", "Use the current approved document."),
          node("Person", "Approval", "The agent verifies the context and sends the reply."),
        ],
      },
      {
        title: "Mark what the model may read",
        caption: "Draw the access boundary and the review point.",
        decisionTitle: "What does a useful draft show?",
        decision: "Show proposed text, its source and missing information. When evidence is missing, give the agent a manual check.",
        artifactLabel: "Design",
        artifact: "An interface sketch and a list of permitted data and sources.",
        nodes: [
          node("Rule", "Approved sources", "Use only the policies and fields approved for this task."),
          node("Model", "Draft reply", "Suggest an answer from the context it receives."),
          node("Interface", "Draft and sources", "The agent can open the policy the draft used."),
          node("Person", "Review", "The agent approves or edits the draft."),
        ],
      },
      {
        title: "Connect the question to human review",
        caption: "An authorized API and document search supply context.",
        decisionTitle: "Where does control sit?",
        decision: "The application enforces access and connects the draft to its sources. The agent controls sending.",
        artifactLabel: "Integration",
        artifact: "The review screen remains usable even when no draft comes back.",
        nodes: [
          node("Input", "Support queue", "Accept the request types covered by the pilot."),
          node("Context", "API and documents", "Retrieve allowed order data and approved policies."),
          node("AI service", "Draft", "Propose a reply and point to the sources used."),
          node("Agent", "Review and send", "Review the draft and send it from the support tool."),
        ],
      },
      {
        title: "Test it on realistic requests",
        caption: "Mix normal questions with incomplete information.",
        decisionTitle: "How do we measure value?",
        decision: "Compare time per response and manual edits. Test how the system reacts when a policy cannot be found.",
        artifactLabel: "Pilot criterion",
        artifact: "Agreed quality and a clear path to manual review.",
        nodes: [
          node("Test", "Valid source", "The draft reflects the current policy."),
          node("Test", "No source", "The interface asks for manual review."),
          node("Test", "Restricted source", "Restricted material stays out of the context."),
          node("Check", "Time and edits", "Compare the pilot with the current process."),
        ],
        tests: ["The draft cites an approved policy.", "A question without a source goes to manual review.", "The restricted document is excluded."],
      },
    ],
    edgeCases: [
      {
        label: "There is no supporting source",
        input: "A customer asks for an exception to the returns policy. None of the approved sources covers it.",
        rule: "If no answer is supported, flag the request for review. Show the question and the sources the agent can check.",
        check: "Add an unsupported question to the evaluation. Expect manual review without an invented policy.",
        rows: [
          ["Search", "No source covers the exception.", "attention"],
          ["Agent", "Manual review is required.", "ok"],
          ["Customer reply", "Waiting for the agent.", "ok"],
        ],
      },
      {
        label: "The document is restricted",
        input: "A more specific version of a policy exists, but it is restricted to another team.",
        rule: "Apply the signed-in user's permissions before building context. If the remaining evidence is insufficient, hand the request to a human.",
        check: "Ask the same question with two test roles and verify that the restricted text never enters context or the narrower role's answer.",
        rows: [
          ["Narrower role", "Can see the general support policy.", "ok"],
          ["Internal document", "Excluded from this role's context.", "attention"],
          ["Broader role", "Can use the approved internal source.", "ok"],
        ],
      },
    ],
    diagrams: [
      { title: "From question to context", caption: "What reaches the model and what comes back.", steps: [
        ["Question", "Request and authorized order ID"], ["Context", "Approved passages and order status"], ["Result", "Draft and source links"],
      ], note: "Search only returns sources the signed-in role can access." },
      { title: "Agent, application and model", caption: "The handoff where a person decides what gets sent.", steps: [
        ["Application", "Enforces access rules"], ["Model", "Suggests a reply with sources"], ["Agent", "Edits and sends the reply"],
      ], note: "The agent has the final decision about contacting the customer." },
      { title: "Model timeout", caption: "The request stays in the support queue when the model is unavailable.", steps: [
        ["Request", "Remains in the support queue"], ["Failure", "No draft arrives before the deadline"], ["Recovery", "The agent continues manually"],
      ], note: "The interface distinguishes model unavailability from a missing source." },
    ],
  },
  privacy: {
    title: "Confidential messaging and private service access",
    problem: "The team wants to understand how messages travel and who can open an internal service.",
    phases: [
      {
        title: "Two separate paths",
        caption: "Sending a confidential message and opening an internal service solve different tasks.",
        decisionTitle: "What needs protection?",
        decision: "Agree which messages and documents are confidential, who can access them and what should be recoverable when a device is lost.",
        artifactLabel: "Acceptance criterion",
        artifact: "The team knows how access is granted, revoked and verified.",
        nodes: [
          node("Team", "Authorized members", "Agree on roles, devices and offboarding."),
          node("Messaging", "Confidential conversation", "Choose how people communicate and recover access."),
          node("Service", "Internal documents", "Define access to files and services separately."),
          node("Recovery", "Lost device", "Agree how to revoke and restore access."),
        ],
      },
      {
        title: "Draw the trust boundaries",
        caption: "Mark where messages are opened and where service access is controlled.",
        decisionTitle: "What does the diagram explain?",
        decision: "For encrypted messaging, separate devices from the relay. Access to the internal service uses a separate VPN connection and application permissions.",
        artifactLabel: "Design",
        artifact: "Map the devices, relays, permitted networks and services.",
        nodes: [
          node("Device", "Sender", "The application prepares the message on the sending device."),
          node("Transport", "Message relay", "Relays encrypted content. Metadata exposure depends on the chosen system."),
          node("Device", "Recipient", "An authorized device opens the message."),
          { ...node("Separate path", "VPN and internal service", "Service access has its own identity and permission checks."), separate: true },
        ],
      },
      {
        title: "Connect to a private service",
        caption: "This is separate from the encrypted messaging path.",
        decisionTitle: "Where is access controlled?",
        decision: "The VPN provides a route into the private network. Network and application rules decide what the signed-in user can open. The virtual machine has a private address.",
        artifactLabel: "Integration",
        artifact: "The network and the application are two different access controls.",
        nodes: [
          node("Start", "Work device", "The user signs in from an authorized device."),
          node("Entry", "VPN", "Provides access to the permitted network."),
          node("Boundary", "Network rules", "Pass only the connections agreed for this service."),
          node("Private network", "Internal application", "User permissions govern which data is shown."),
        ],
      },
      {
        title: "Check access and recovery",
        caption: "Simulate a lost device and a dropped connection in a test environment.",
        decisionTitle: "How do we check the rules?",
        decision: "Try authorized and denied access, revoke access for a test device and restore a service from a backup.",
        artifactLabel: "Rollout criterion",
        artifact: "The team can revoke access and repeat the recovery procedure.",
        nodes: [
          node("Test", "VPN disconnected", "The internal service is unreachable from the public network."),
          node("Test", "Access revoked", "The revoked account cannot open the service."),
          node("Test", "Restore a backup", "Recover approved data on a test instance."),
          node("Check", "Record", "Compare actual outcomes with the agreed rules."),
        ],
        tests: ["The service is unreachable outside the permitted network.", "The revoked account cannot access the service.", "The backup was restored and verified on a test instance."],
      },
    ],
    edgeCases: [
      {
        label: "The VPN connection drops",
        input: "A team member opens the internal portal, then loses the VPN connection before their new request reaches the application.",
        rule: "The portal is only reachable through the permitted private network. The interface shows a connection failure and retains unsent form input in the open page where permitted.",
        check: "Drop the test device's VPN before sending. Check portal access, the error shown and that no successful write was recorded.",
        rows: [
          ["Tunnel", "The VPN connection dropped.", "attention"],
          ["Portal", "Waiting for reconnection.", "attention"],
          ["Database", "The unsent request has no committed write.", "ok"],
        ],
      },
      {
        label: "The team revokes access",
        input: "Someone leaves the team with an internal portal session still open.",
        rule: "Revoke VPN access and application sessions. The server checks permission on subsequent requests. Messaging membership is handled separately.",
        check: "Test a revoked session and a current team member. Verify the revoked session fails and authorized access still works.",
        rows: [
          ["Old session", "The next request is denied.", "attention"],
          ["Current member", "Allowed data remains available.", "ok"],
          ["Audit record", "The revocation is recorded.", "ok"],
        ],
      },
    ],
    diagrams: [
      { title: "Message path and metadata", caption: "Message contents and connection data have different visibility boundaries.", steps: [
        ["Sender", "Prepares the message on their device"], ["Relay", "Forwards encrypted content"], ["Recipient", "Opens it on an authorized device"],
      ], note: "What the relay can see about a connection depends on the messaging system and its configuration." },
      { title: "Roles and service access", caption: "Network access and application permissions are separate checks.", steps: [
        ["Administrator", "Grants or revokes access"], ["Network", "Allows permitted traffic"], ["Application", "Checks identity and document permissions"],
      ], note: "Someone may have network access without permission to open a particular document." },
      { title: "A lost device", caption: "What the team does when a device leaves a user's control.", steps: [
        ["Report", "Log the lost device"], ["Revoke", "Remove access and invalidate sessions"], ["Verify", "A test request is denied"],
      ], note: "Check access to the messaging account and the internal service as separate processes." },
    ],
  },
};
