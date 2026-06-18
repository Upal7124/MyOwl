const StuCard = (props) => {
  const { Studata } = props;
  return (
    <div className="Body">
      <div className="stuCard">
        <h3>{Studata.gender}</h3>
        <h3>{`${Studata.name.title} ${Studata.name.first} ${Studata.name.last}`}</h3>
      </div>
    </div>
  );
};
export default StuCard;
