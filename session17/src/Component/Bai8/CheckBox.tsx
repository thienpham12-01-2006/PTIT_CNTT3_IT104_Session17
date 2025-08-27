import React from "react";

type State = {
  interest: string[];
};

export const CheckBox = () => {
  const [state, setstate] = React.useState<State>({ interest: [] });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    if (checked) {
      setstate({ ...state, interest: [...state.interest, value] });
    } else {
      setstate({
        ...state,
        interest: state.interest.filter((item) => item !== value),
      });
    }
  };

  return (
    <>
      <p>So thich: {state.interest.join(", ")}</p>
      <input
        type="checkBox"
        name=""
        id=""
        value="Di choi"
        onChange={handleChange}
      />
      Di choi
      <br />
      <input
        type="checkBox"
        name=""
        id=""
        value="Code"
        onChange={handleChange}
      />
      Code
      <br />
      <input
        type="checkBox"
        name=""
        id=""
        value="Boi loi"
        onChange={handleChange}
      />
      Boi Loi
      <br />
      <input
        type="checkBox"
        name=""
        id=""
        value="Nhay day"
        onChange={handleChange}
      />
      Nhay day
    </>
  );
};
