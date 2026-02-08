import React from 'react';
import FlipbookCover from './FlipbookCover';
import MonthlyPage from './MonthlyPage';
import ButterflyOfMonth from './ButterflyOfMonth';
import FinalPage from './FinalPage';

function Flipbook({ childData }) {
  const { childName, superheroName, favoriteShape, favoriteColor, monthlyEntries, spotlight, finalAffirmation } = childData;

  return (
    <div className="flipbook">
      <FlipbookCover
        childName={childName}
        superheroName={superheroName}
        favoriteShape={favoriteShape}
        favoriteColor={favoriteColor}
      />

      {monthlyEntries.map((entry, index) => (
        <MonthlyPage
          key={index}
          month={entry.month}
          badgeName={entry.badgeName}
          teacherMessage={entry.teacherMessage}
          emoji={entry.emoji}
          voiceUrl={entry.voiceUrl}
          parentNote={entry.parentNote}
        />
      ))}

      <ButterflyOfMonth
        studentName={spotlight.studentName}
        badgeTitle={spotlight.badgeTitle}
        quote={spotlight.quote}
        sparkle={true}
        voiceUrl={spotlight.voiceUrl}
      />

      <FinalPage childName={childName} />
    </div>
  );
}

export default Flipbook;
Exclusive Non Exclusive Belong to Alicia C Lacy (c)
