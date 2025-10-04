type CoinsType = {
  classname: Record<string, string>;
};

export const Coins = ({ classname }: CoinsType) => {
  return (
    <div className={classname.coinFx} aria-hidden="true">
      <span className={classname.coin}></span>
      <span className={classname.coin}></span>
      <span className={classname.coin}></span>
      <span className={classname.coin}></span>
      <span className={classname.coin}></span>
    </div>
  );
};
