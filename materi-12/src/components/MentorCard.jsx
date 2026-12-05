function MentorCard({ nama, keahlian, pengalaman, warna }) {
    const gayaKartu = {
        borderTop: `5px solid ${warna}`,
    };

    return (
        <div className="mentor-card" style={gayaKartu}>
            <div className="mentor-avatar">
                {nama.charAt(0)}
            </div>

            <h3>{nama}</h3>
            <p className="mentor-keahlian">{keahlian}</p>
            <p>Pengalaman: {pengalaman}</p>
        </div>
    );
}

export default MentorCard;