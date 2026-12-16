import TextLink from "./TextLink";

export default function About() {
  return (
    <section id="about" className="py-8 scroll-mt-24">
      <div className="px-4">
        <p className="text-gray-300 leading-relaxed">
          I'm an ML Researcher at
          {" "}<TextLink href="https://www.janestreet.com/join-jane-street/machine-learning/">
            Jane Street
          </TextLink>
          , where I am working on large-scale ML for trading.
          I'm also serving as an Area Chair for
          {" "}<TextLink href="https://neurips.cc/">NeurIPS</TextLink>,
          {" "}<TextLink href="https://icml.cc/">ICML</TextLink>{" "}
          and
          {" "}<TextLink href="https://iclr.cc/">ICLR</TextLink>.

          <br /><br />

          Before Jane Street, I was a Principal Researcher at
          {" "}<TextLink href="https://www.microsoft.com/en-us/research/lab/microsoft-research-ai-for-science/">
            Microsoft Research AI for Science
          </TextLink>.
          My work on
          {" "}<TextLink href="https://en.wikipedia.org/wiki/Retrosynthetic_analysis">
            retrosynthesis
          </TextLink>{" "}
          was
          {" "}<TextLink href="https://www.nature.com/articles/s41586-026-11160-9">published in Nature</TextLink>{" "}
          and deployed at
          {" "}<TextLink href="https://www.gsk.com/">GSK</TextLink>.
          I also developed generative models of molecules, which were used by
          {" "}<TextLink href="https://www.novartis.com/">
            Novartis
          </TextLink> with 150+ synthesized proposals.

          <br /><br />

          Before this, I studied Theoretical Computer Science at
          {" "}<TextLink href="https://en.wikipedia.org/wiki/Jagiellonian_University">Jagiellonian University</TextLink>{" "}, and interned at
          {" "}<TextLink href="https://deepmind.google/">Google Brain</TextLink>
          ,
          {" "}<TextLink href="https://tensorflight.com/">Tensorflight</TextLink>{" "}
          and
          {" "}<TextLink href="https://www.janestreet.com/">Jane Street</TextLink>.
          Among other things, I co-authored
          {" "}<TextLink href="https://arxiv.org/abs/1701.06538">the original sparsely-gated MoE paper</TextLink>, and worked on
          {" "}<TextLink href="https://arxiv.org/abs/1811.09828">architecture search</TextLink>,
          {" "}<TextLink href="https://arxiv.org/abs/1910.04915">multi-task learning</TextLink>{" "}
          and
          {" "}<TextLink href="https://arxiv.org/abs/2008.10041">computer vision</TextLink>.
          I also had
          {" "}<TextLink href="https://cphof.org/profile/topcoder:krismaz">some success in competitive programming</TextLink>
          , advancing to the finals of Facebook HackerCup (top-25 worldwide), Distributed Google CodeJam (top-20 worldwide) and Google HashCode, and ranking 14th and 34th at the ACM ICPC finals.
          I've set problems for ACM ICPC regionals and IOI.

          <br /><br />

        </p>
        <div className="mt-6 pt-6 border-t border-gray-700/50 text-gray-400">
          <span className="text-base">For more details&nbsp;</span>
          <a
            href="/assets/CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 font-semibold transition-all duration-200 hover:gap-2 gap-1"
          >
            see my full CV
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18 13v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
