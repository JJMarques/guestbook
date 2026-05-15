import { getMessages } from "@/actions/messages";
import GuestbookForm from "@/components/GuestbookForm";

export default async function Home() {
  const allMessages = await getMessages();

  return (
    <main className="minh-h-screen bg-background">
      <div className="max-w-200 mx-auto px-4 py-16">
        <div className="mb-12">
          <h1 className="text-2x1 font-semibold text-text-primary mb-2">
            Guestbook
          </h1>
          <GuestbookForm />
          <div className="mt-12 flex flex-col gap-4">
            {allMessages.map((msg) => (
              <div key={msg.id} className="min-h-20 p-4 bg-surface rounded-lg border border-border">
              <p className="text-text-primary text-sm">{msg.message}</p>
              <p className="text-text-secondary text-xs mt-2">{msg.name}</p>
            </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}