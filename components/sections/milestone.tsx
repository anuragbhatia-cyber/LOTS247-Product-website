const videoId = "1rBzlCXDSeM";

export function Milestone() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container-x">
        <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-3xl border border-ink-300/60 bg-white p-5 md:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:p-10">
          <div>
            <h2 className="text-2xl font-bold text-ink-900 md:text-[28px]">A Defining Milestone</h2>
            <div className="mt-4 flex flex-col gap-3 text-[14px] leading-normal text-ink-700 md:text-[15px]">
              <p>
                Lawyered&apos;s journey reached a defining moment on Ideabaaz
                S1, marking one of the most significant milestones in our
                evolution as a legal-tech platform.
              </p>
              <p>
                On national television, Lawyered secured an All-Titan deal, a
                powerful validation of both our vision and the scale at which
                we are building. The unanimous backing reflected strong belief
                in the problem we are solving and the long-term impact
                Lawyered aims to create.
              </p>
              <p>
                We are proud to be backed by an exceptional group of investors
                who bring deep entrepreneurial experience and strategic
                insight. This milestone represents more than funding.
              </p>
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink-900 shadow-card">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}`}
              title="What If Challans Could Be Resolved on the Spot? | Lawyered Full Pitch | Ideabaaz"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
