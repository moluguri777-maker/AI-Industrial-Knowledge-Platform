function MessageBubble({
  sender,
  text,
  confidence,
  sources = [],
}) {

  const isUser = sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>

      <div
        className={`max-w-[75%] rounded-xl px-4 py-3 ${
          isUser
            ? "bg-cyan-600 text-white"
            : "bg-slate-100 text-slate-800"
        }`}
      >

        <p className="whitespace-pre-wrap">{text}</p>

        {!isUser && confidence && (

          <div className="mt-3 text-sm">

            <span className="font-semibold">
              🎯 Confidence:
            </span>{" "}

            <span className="text-green-600 font-semibold">
              {confidence}
            </span>

          </div>

        )}

        {!isUser && sources.length > 0 && (

          <div className="mt-3 border-t pt-2 text-xs text-slate-600">

            <p className="font-semibold mb-1">
              📄 Sources
            </p>

            {sources.map((source, index) => (

              <div key={index}>
                {source.source} • Page {source.page}
              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default MessageBubble;