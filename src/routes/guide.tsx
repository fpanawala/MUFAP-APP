import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, InfoSection } from "@/components/info-page";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "Guide · PakFund Screener" },
      {
        name: "description",
        content:
          "Plain-language guide to NAV, sale load, expense ratio, annualized returns, and Pakistan open-end fund categories.",
      },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <InfoPage kicker="Learn" title="How to read a Pakistan mutual fund">
      <p>
        PakFund Screener lines up open-end funds using public MUFAP figures. This page explains the words on the
        screen. It is education, not a recommendation to buy, hold, or sell any fund.
      </p>

      <InfoSection title="NAV">
        <p>
          NAV is the net asset value. It is the fund’s investments minus its liabilities, divided by the number of
          units. When you already hold units, the NAV is the price those units are worth for a normal redemption.
          A rising NAV means the portfolio gained. A falling NAV means it lost value, or paid a dividend that was
          not reinvested in the figure you are looking at.
        </p>
        <p>
          Money-market NAVs often creep up by a few paisa a day because the fund holds very short paper. Equity
          NAVs move with the stock market and can fall for months. Do not compare a money-market NAV of 10 with an
          equity NAV of 150. The level of the NAV is not the return. The change is the return.
        </p>
      </InfoSection>

      <InfoSection title="Offer price and sale load">
        <p>
          The offer price is what a new buyer pays. If the offer is higher than the NAV, the gap is the front-end
          sale load. PakFund shows that gap as a percent of NAV. You pay it once, on the way in. It is not a yearly
          fee.
        </p>
        <p>
          Example. NAV 10.86 and offer 10.97 is a load of about 1.0%. On PKR 100,000 you pay the offer, so about
          PKR 1,000 never becomes units. Redeeming later is usually at NAV. This screener has no back-end or exit
          load field. If an AMC charges one, it is extra and is not in these numbers.
        </p>
      </InfoSection>

      <InfoSection title="Expense ratio and management fee">
        <p>
          The management fee is the AMC’s charge. The expense ratio, often called TER, is wider. It includes the
          management fee plus the trustee, listing, rating, and other running costs that are taken out of the fund.
          Both are yearly rates. A 1.86% expense ratio means about PKR 1,860 a year on PKR 100,000, taken gradually
          from the NAV, not as a bill you pay.
        </p>
        <p>
          MUFAP returns are already net of that drag. The NAV you see is after the fee has been deducted. PakFund
          does not subtract the expense ratio a second time in the Total or Annualized columns. The separate “After
          fees” ranking lens is only a haircut for sorting cheaper funds higher. It is not your take-home return.
        </p>
      </InfoSection>

      <InfoSection title="Total, annualized, and ann. after load">
        <p>
          Total is what the fund actually made over that window. +1.33% in the 1M column means the fund gained 1.33%
          that month. It does not mean 1.33% a year.
        </p>
        <p>
          Annualized stretches a short-window gain out to a year, so a cash fund can be compared with the policy
          rate. A month of +1.00% is roughly 12.7% a year if every month matched it. They will not. Use the 1-year
          total when you want the result that actually happened.
        </p>
        <p>
          Ann. after load takes the sale load off that window’s gain first, then annualizes what is left. Over a
          full year it is close to the annual return minus the load. Over one month the same 1% load wipes out most
          of the month, so the annualized leftover looks very small. That is the cost of a short hold, not a change
          in the fund’s yield. Equity funds are not annualized. Their “After load” column is the total return after
          the sale load.
        </p>
      </InfoSection>

      <InfoSection title="Categories">
        <p>
          Money market and cash funds hold overnight deposits and very short government or bank paper. The NAV is
          steady. The yield resets quickly when the State Bank changes the policy rate.
        </p>
        <p>
          Income funds hold a mix of bonds, sukuk, and deposits. They can beat cash when bond prices rise, and lag
          when prices fall. Aggressive income funds take more credit risk or more maturity risk. The extra yield is
          not free.
        </p>
        <p>
          Sovereign and government securities funds hold government paper: treasury bills, PIBs, or Islamic
          government instruments. The coupon follows government yields, which sit near the policy rate. The NAV also
          moves with bond prices. A hike pushes longer paper down, so the trailing return can look worse than the
          coupon. A cut does the opposite.
        </p>
        <p>
          Fixed-rate or fixed-return plans lock a rate for a stated term. You give up the chance to pick up a higher
          cash yield if rates rise. Equity funds hold shares. Allocation and balanced funds mix shares and debt, so
          they sit between the two.
        </p>
      </InfoSection>

      <InfoSection title="Conventional and Islamic">
        <p>
          Conventional funds may use interest-bearing deposits and bonds. Islamic, or Shariah-compliant, funds use
          structures their Shariah adviser accepts, such as sukuk and Islamic bank placements. PakFund keeps the two
          lists separate. A high return on one side is not a reason, by itself, to switch the other side. Compare a
          fund with its own category.
        </p>
      </InfoSection>

      <InfoSection title="Cash versus sovereign">
        <p>
          The yield panel compares the median cash fund with the median sovereign fund. Cash is ahead when short
          rates are firm and longer government paper has just fallen in price. Sovereign pulls ahead when yields
          fall and bond prices rise. Neither result is a promise about next month. The panel states the rule it
          used.
        </p>
      </InfoSection>

      <InfoSection title="Consistency">
        <p>
          Consistency is not a volatility number and it is not the Sharpe ratio. It asks one question: in how many
          of the standard windows did this fund beat the middle fund in its own category?
        </p>
        <p>
          The windows are 1 month, 3 months, 6 months, and 1 year. Year-to-date is left out, because it overlaps
          the others. For each window the screener takes the category median, conventional or Islamic separately.
          A fund scores a point when its return is at least that median. The score on screen is points divided by
          the windows it could be judged on, shown as a percent. Four out of four is 100. Two out of four is 50.
        </p>
        <p>
          A window is skipped if the fund has no return for it, or if a yield print looks too high to trust: above
          22% annualized for one month, 20% for three months, or 28% for six months and one year. The median itself
          needs at least four peer funds. If fewer than two windows can be judged, the fund is left off the
          consistency list rather than given a made-up score.
        </p>
        <p>
          That score is also 18% of the keep / watch / move total. The rest is peer-relative return (70%) and a
          cheaper-than-peers expense ratio (12%). A fund can lead for one hot month and still score low on
          consistency if it was below the median in the longer windows. Beating the median is not the same as
          beating the policy rate, and it is not a forecast.
        </p>
      </InfoSection>

      <InfoSection title="Keep, watch, and consider moving">
        <p>
          Those words compare a fund with the other funds in its own bucket. Keep means it has been ahead of most
          peers, reasonably consistent, and not expensive for the group. Watch means the picture is mixed. Consider
          moving means it has been lagging, or it is expensive relative to peers that did better. The score is not
          a forecast and it ignores your tax, your lock-in, and any exit load.
        </p>
      </InfoSection>

      <InfoSection title="Questions">
        <p>
          <strong className="font-medium text-fg">Is a higher NAV a better fund?</strong> No. NAV is a price level.
          Look at the percent change.
        </p>
        <p>
          <strong className="font-medium text-fg">Why is a sovereign fund under the policy rate?</strong> The policy
          rate is an overnight benchmark. A sovereign fund’s past return also includes bond-price moves and its fee.
          After a hike, the trailing number can sit below the new policy rate even though new government paper is
          being auctioned near that rate.
        </p>
        <p>
          <strong className="font-medium text-fg">What does a 75% consistency score mean?</strong> The fund beat
          its category median in three of the four windows from one month to one year. It does not mean the return
          varied by 75%, and it does not mean the fund made 75%.
        </p>
        <p>
          <strong className="font-medium text-fg">Does “after fees” include the load?</strong> No. Published returns
          are already after the expense ratio. Ann. after load is the column that removes the front-end sale load.
        </p>
        <p>
          <strong className="font-medium text-fg">Can I place an order here?</strong> No. This is a reader. Dealing
          is between you and the AMC or a distributor. Confirm the live NAV and offer on MUFAP before you act.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
