import React from "react";

type FilmProps = {
  title?: string;
  name?: string;
  year?: string;
  studio?: string;
};

export default class Film extends React.Component<FilmProps> {
  

  render() {
    const { title, name, year, studio } = this.props;

    return (
      <div id="filmDiv">
        <p>{title}</p>
        <p>Режисёр: {name}</p>
        <p>Год: {year}</p>
        <p>Киностудия: {studio}</p>
      </div>
    );
  }
}