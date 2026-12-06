# -*- coding: utf-8 -*-
"""Letters to Future Me (Volume II): one deep prompt and seven daily lines for each of the 48 commands.

Week 1 is the sample published on the store and must not change without updating the site.
"""

PROMPTS = {
 1: dict(  # Repent
  deep="Write to the you who will read this a year from now. Name the direction you are turning from today, and describe the person who has kept walking the other way. Tell them what the first week felt like, so they remember it was hard and it was worth it.",
  daily=["What am I turning from, as of today?", "What will I be glad, later, to have changed now?", "Date this turn. Describe it in one line.", "What would the next me thank me for stopping?", "What is the smallest proof that I turned today?", "Write the sentence I want to find here in a year.", "Dear Future Me, I turned from..."]),
 2: dict(  # Follow Me
  deep="Write to yourself at the last page of this book. Make three plain predictions about where following Jesus will have taken you by then. Leave a blank line under each. When you get there, you will mark which came true and which He changed.",
  daily=["Where did I follow today without being asked twice?", "What am I still holding that I said I would leave?", "Whom will I be following a year from now?", "Write today's step in one line, with the date.", "What did I risk by moving at all?", "What do I hope later me no longer needs?", "Dear Future Me, the first step was..."]),
 3: dict(  # Rejoice
  deep="Future you will remember the hard parts of this season first. Give them the other record. List five things that made you glad this week, each with its day and place, small enough to forget. Then name the one you think God sent on purpose.",
  daily=["What made me glad today? Give it a time.", "Who laughed with me?", "What good news did I almost keep to myself?", "What gladness from last year do I still remember?", "Where was gladness waiting in an ordinary place?", "Which joy from today belongs in the record?", "Dear Future Me, don't forget the day..."]),
 4: dict(  # Let Your Light Shine
  deep="Write to yourself ten years from now about the person you want people to see: not your face, your works. Name two works you are doing now that you hope are still lit then. Name one you hope you have stopped doing for applause.",
  daily=["What good did I do today that no one will remember?", "Who saw my work and thanked God, not me?", "Where did I hide my light to fit in?", "What would I keep doing if it were never noticed?", "Whose light from years ago still reaches me?", "What work do I want to still be doing in ten years?", "Dear Future Me, the light I want you still carrying is..."]),
 5: dict(  # Honor God’s Law
  deep="Write down one command you are keeping right now and one you are not. Date both. For the second, write the reason you gave yourself, word for word, so future you can read it back. Then predict what keeping it would change by the next New Moon.",
  daily=["Which command did I keep today without thinking?", "Which did I bend, and what did I call it?", "What reason did I give myself today?", "Would I want my children to copy what I did?", "One law I want to be known for keeping.", "What will future me thank me for refusing?", "Dear Future Me, the command I am keeping for you is..."]),
 6: dict(  # Be Reconciled
  deep="Write to yourself at the next New Moon about one relationship with a break in it. Describe the break as a record would: the date it began, what was said, what was not. Then answer two questions. If you do nothing, where is this in a year? If you go first?",
  daily=["Whose name did I avoid today?", "When did this break begin, exactly?", "What would going first cost me this week?", "What have I told others that I haven't told them?", "How much longer am I willing to wait?", "What do I want this to look like in a year?", "Dear Future Me, did we ever go to..."]),
 7: dict(  # Do Not Lust
  deep="Write to the person you will be in five years about one habit of looking you want gone by then: a screen, a scroll, a way of sizing people up. Write what it costs you now, in plain terms. Then write today's date as the day you started cutting it off.",
  daily=["What did I look at today that I wish I hadn't?", "Whom did I see as a whole person today?", "What did this habit cost me this week?", "Write the date of the last time I gave in.", "What do I want my eyes trained on in five years?", "What is tomorrow's guard?", "Dear Future Me, I cut this off on..."]),
 8: dict(  # Keep Your Word
  deep="Make one promise to future you that is small enough to keep before the next New Moon. Write it in one sentence, with no softening words. Sign and date it. Then write what you will put on this page if you break it, so the record stays true either way.",
  daily=["What did I say today that I'll be held to?", "Where did I add words to sound surer?", "Which promise is overdue, and by how long?", "What did I finish that I said I would?", "Where should I have said no?", "What can I promise that I will actually keep?", "Dear Future Me, I give you my word that..."]),
 9: dict(  # Go the Second Mile
  deep="Someone will ask too much of you this week. Write it down before it happens: what you expect to feel, what you will be tempted to count, and what going the second mile freely would look like. At the Full Moon, write underneath what actually happened.",
  daily=["Who asked something of me today?", "What did I give that no one will repay?", "What did I count while I gave it?", "How long will I keep this score if I start it?", "Who once went the extra mile for me?", "Where might I be asked for more tomorrow?", "Dear Future Me, this week I gave without counting..."]),
 10: dict(  # Love Your Enemies
  deep="Name someone who has wronged you. Write what they did in three plain sentences. Then write the story you have been telling about them since. Ask future you to read both in a year and say which one still holds. End with one prayer for them, dated today.",
  daily=["Whom did I argue with in my head today?", "What did they actually do, in one sentence?", "What have I added to it since?", "What good can I do them without their knowing?", "Did I pray for them today?", "What will I wish I had done, a year from now?", "Dear Future Me, I prayed for them today, and..."]),
 11: dict(  # Be Perfect
  deep="Perfect here means whole. List what is half-finished in your life: rooms, apologies, plans, prayers. Beside each, write a date it could be whole by. Mark the one you hope is finished first, and the one you are handing to God because only He can finish it.",
  daily=["What did I leave half done today?", "What did I finish, even something small?", "Where did I stall because it wasn't perfect yet?", "What is ready that I keep polishing?", "What can only God complete?", "Which unfinished thing will I touch tomorrow?", "Dear Future Me, I hope by now we finished..."]),
 12: dict(  # Practice Secret Disciplines
  deep="Write to yourself a year from now about a practice no one else knows you keep: a prayer, a gift, a fast, an hour. Do not describe how good it is. Write only when and where you keep it. Then ask future you whether it is still hidden, and still kept.",
  daily=["What did I do today that no one will ever know?", "When did I want someone to notice?", "Where is my closet this week?", "What did I give without telling anyone?", "Did I keep today's quiet hour?", "Which hidden habit do I want to last for years?", "Dear Future Me, our secret with God is..."]),
 13: dict(  # Lay Up Treasures in Heaven
  deep="Write two lists for this week. First, what you own that took most of your time. Second, what you gave away: money, hours, things. Moth and rust will come for the first list. Ask future you what became of the second, and where your heart went with it.",
  daily=["What did I buy today that I'll forget within a year?", "What did I give today that someone will remember?", "What did I put away for later, and why?", "Where did my heart follow my money?", "What do I own that owns me?", "What would I carry out of a fire?", "Dear Future Me, what I am storing up for you is..."]),
 14: dict(  # Seek God’s Kingdom
  deep="Write tomorrow's schedule as it really is. Then write it again with God's kingdom first. Ask future you to hold their own calendar against both, a year from now, and tell you honestly which one they ended up living.",
  daily=["What came first today?", "What took more of today than I planned?", "Which worry from last month never came true?", "Which worry did I carry longest today?", "What do I have now that I once prayed for?", "What goes first tomorrow?", "Dear Future Me, I hope your first hour belongs to..."]),
 15: dict(  # Judge Not
  deep="Write down a judgment you hold about someone right now, as a verdict: one sentence, no hedging. Date it. Then write what evidence would change your mind. Leave space for future you to write whether that evidence came, and what they make of your verdict.",
  daily=["Whom did I size up today?", "What did I decide before I asked?", "What measure did I use on someone?", "Would I want that measure used on me?", "Which verdict from last month has aged badly?", "Whom will I give a second look tomorrow?", "Dear Future Me, the verdict I am withdrawing is..."]),
 16: dict(  # Do Not Throw Pearls to Pigs
  deep="Write about something holy to you that you handed to the wrong hands: a confidence, a dream, a prayer shared for applause. Then write the names of the people who have earned the right to hear your best things now. Ask future you whether that list grew.",
  daily=["What did I share today too quickly?", "Who keeps what I tell them?", "What dream did I guard today?", "Where did I argue when silence was wiser?", "What deserves a better room than I gave it?", "Whom will I trust with the next thing?", "Dear Future Me, I kept this close because..."]),
 17: dict(  # Ask, Seek, Knock
  deep="Write three requests, each dated today: one you are asking God for plainly, one you are still searching for, and one door you are knocking on. Under each, leave three lines for future you to write what was given, what was found, and what opened.",
  daily=["What did I ask for today? Date it.", "What did I search for that I can't name yet?", "Which door did I knock on today?", "Which old request am I still waiting on?", "What answer came years after I asked?", "What will I want to have asked for by next year?", "Dear Future Me, today I am asking for..."]),
 18: dict(  # Do Unto Others
  deep="Picture yourself at eighty, needing help. Write how you would want to be spoken to, waited on and visited. Then write whose life right now looks like that picture, and one thing you will do for them this week. Future you will check.",
  daily=["How did I want to be treated today?", "Whom did I treat that way?", "Who is waiting on me right now?", "What did I expect that I didn't give?", "What was done for me that I can pass on?", "What can I do tomorrow that I'd want done for me?", "Dear Future Me, I hope people say you treated them..."]),
 19: dict(  # Choose the Narrow Way
  deep="Name a choice in front of you with a wide road and a narrow one. Write both endings as if you are a year down each road: one paragraph each, plain facts only. Then tell future you which road you took today, and why.",
  daily=["Which road did today's choices build?", "What did the easy road cost me last year?", "What would the narrow road cost me this week?", "What will I wish I'd chosen, a year on?", "Who walked the narrow way before me?", "Which gate will I walk through tomorrow?", "Dear Future Me, I chose the narrow way when..."]),
 20: dict(  # Beware of False Prophets
  deep="Write the three voices you listen to most right now: a preacher, a feed, a friend, your own inner voice. Beside each, write what it promises. Leave room for future you to write what each one actually produced. Fruit is the record.",
  daily=["Whose voice did I hear most today?", "What did it promise me?", "What fruit did it leave?", "Which voice from five years ago was wrong?", "Who tells me the truth when it costs them?", "Whose voice do I want shaping me next year?", "Dear Future Me, the voice I am leaving behind is..."]),
 21: dict(  # Pray for Laborers
  deep="Look at your street, your work, your church, and write the needs no one is meeting. Pray, on the page, for workers to be sent, by name where you can. Then write a question to yourself at the end of this book: were you one of the people sent?",
  daily=["What need will still be there next year if no one comes?", "Whose quiet labor kept today running?", "Whose name will I pray for every day this week?", "What work have I been called to and avoided?", "Who was once sent to help me?", "What harvest am I standing in?", "Dear Future Me, I hope you were sent to..."]),
 22: dict(  # Be Wise as Serpents
  deep="Write about a place where you walk among wolves: a job, a family table, a market. Write the plain facts a newcomer would need to know about how it works. Then write the line you will not cross to win there, and ask future you whether it held.",
  daily=["What did I learn today the hard way?", "What did I notice in time?", "What did I refuse to do to win?", "What did I say that I should have kept back?", "What do I know now that I wish I'd known then?", "What should I remember next time I'm there?", "Dear Future Me, I hope you stayed gentle in..."]),
 23: dict(  # Fear Not
  deep="Write your biggest fear right now in its exact form: who, what, when. Date it. Then write what you would do if it came true, step by step. Leave the rest of the page for future you to write what actually happened, and where God was in it.",
  daily=["What am I afraid will happen?", "How likely is it, honestly, out of ten?", "What did I do today in spite of it?", "Which old fear never came true?", "Who would stand with me if it did?", "What has God done before that I can count on?", "Dear Future Me, I was afraid of this, and..."]),
 24: dict(  # Hear God’s Voice
  deep="Be quiet for five minutes before you write. Then write one sentence you believe God may be saying to you this season. Do not explain it. Date it, and ask future you to write what it turned out to mean, once they have lived it.",
  daily=["What did I almost not hear today?", "What did I hear today that I want to keep?", "What keeps coming up lately?", "Whose words stayed with me?", "What did I hear a year ago that I understand now?", "What do I hope I'll understand later?", "Dear Future Me, this season I keep hearing..."]),
 25: dict(  # Take My Yoke
  deep="List what you are pulling right now. Beside each, write whose yoke it is: yours, someone else's, or His. A neck holds one beam. Tell future you which loads you expect to have set down by the next New Moon, and which you hope to be carrying with Him.",
  daily=["What did I pull alone today?", "Whose expectations did I carry?", "Where did I set my own pace and tire?", "What load was lighter when shared?", "What am I learning only by carrying it with Him?", "What can I set down before tomorrow?", "Dear Future Me, I hope by now we carry..."]),
 26: dict(  # Honor Your Parents
  deep="Write what you inherited from the people who raised you: one habit, one phrase, one wound, one gift. Then write what you want to hand on to whoever comes after you. Ask future you which ones they kept, and which they changed.",
  daily=["What did I say today that my parent used to say?", "What did they get right?", "What am I still carrying from them?", "What will I wish I'd asked them?", "What will the next generation say I handed on?", "What do I want to hand on?", "Dear Future Me, from them we inherited..."]),
 27: dict(  # Beware of Leaven
  deep="Name one small attitude that has crept in this year: a cynicism, a complaint, a habit of performing. Trace it back to where it started, as precisely as you can. Then write what the whole loaf looks like in five years if it keeps rising.",
  daily=["When did this attitude first show up?", "Whose company is changing me?", "What did I say today that wasn't really me?", "What will this habit look like in five years?", "What did I let in that will spread?", "What small good thing could spread instead?", "Dear Future Me, the small thing I am keeping out is..."]),
 28: dict(  # Deny Yourself
  deep="Describe the person you are protecting: the image, the title, the version you want others to see. Then write what following Jesus might ask you to lay down of it this year. Tell future you what you hope they no longer need to defend.",
  daily=["What did I defend today that won't matter next year?", "What will my reputation matter in fifty years?", "What did I give up for someone else?", "What did following cost me this week?", "What did I let someone else get credit for?", "What would I lay down if no one noticed?", "Dear Future Me, I hope you no longer need..."]),
 29: dict(  # Do Not Despise Little Ones
  deep="Write about a child, or someone small in the world's eyes, who is in your life now. Record the details you would otherwise forget: what they said, what they love, how they laugh. Then tell future you what you hope you did for them.",
  daily=["Who will remember how I treated them?", "What did a child say today that I want to keep?", "Where was I in a hurry with someone small?", "What would their angel have seen me do?", "What did I notice about someone easily ignored?", "Whom will I make time for tomorrow?", "Dear Future Me, I hope they remember us as..."]),
 30: dict(  # Go to Offenders
  deep="Write the date you were wronged and the last date you spoke to the person about it. Count the days between. Then write the conversation you would have with them alone, and the date you will try. Leave a line for future you to record whether it happened.",
  daily=["How many days has this gone unsaid now?", "Whom have I told instead of them?", "What will this cost if it runs another year?", "Do I want to win, or to gain my brother?", "Which part of this will I own when I go?", "What date will I set to go?", "Dear Future Me, on the day we went to them..."]),
 31: dict(  # Beware of Covetousness
  deep="List three things you want this year that you do not have. Beside each, write what you believe having it would give you. Ask future you to write whether they got it, and whether it gave them that. Then write what your life does consist of.",
  daily=["What did I want today that I'd forget by spring?", "Which thing I wanted last year did I get?", "Did it give me what I thought it would?", "What did I once want that I now own and ignore?", "What do I want to need less of next year?", "What would enough look like by the next New Moon?", "Dear Future Me, enough looked like..."]),
 32: dict(  # Forgive Offenders
  deep="Peter wanted a number. Write the count you have kept against one person. Then write the debt as a receipt: what they owe, in plain words. Mark it \"forgiven\" and date it, even if you only partly mean it yet. Ask future you how it reads now.",
  daily=["What did I forgive today?", "What am I still counting?", "How old is this grudge?", "Who forgave me years ago?", "What would it mean to tear up the receipt?", "Whom will I need to forgive again tomorrow?", "Dear Future Me, I released this debt on..."]),
 33: dict(  # Honor Marriage
  deep="Write to yourself at the next anniversary that matters: a wedding, a friendship, a vow. Describe what is holding it together right now and what is pulling at it. Then write one promise you will renew this week in action, and predict whether it will hold.",
  daily=["Which promise did I keep today that I'll be glad of later?", "What came between us today?", "What did I say that built trust?", "What have I not said that I should?", "What do I want us to remember about this year?", "What will we celebrate next year, God willing?", "Dear Future Me, I hope what God joined is still..."]),
 34: dict(  # Be a Servant
  deep="Write the job description of the person you hope to be in ten years. Then rewrite it as a servant's: every task, nothing for show. Tell future you which version you think they will be living, and which task you started this week.",
  daily=["Whom will I be serving in ten years?", "What did I start today that no one will notice for years?", "What did I think was beneath me?", "Who served me long before I noticed?", "What did I do that no one will thank me for?", "Whom will I serve before the next New Moon?", "Dear Future Me, the task I started for others is..."]),
 35: dict(  # Be a House of Prayer
  deep="Picture an ordinary day as a house, one room for each hour. Write which rooms are kept for prayer and which have become markets. Choose one room to clear this week, and ask future you whether it stayed clear.",
  daily=["Which hour of today will I wish I'd prayed in?", "What crowds prayer out most weeks?", "What did I sell my attention to?", "Which hour was quietest?", "With whom did I pray?", "Which room will I clear before the Full Moon?", "Dear Future Me, the room I cleared for prayer was..."]),
 36: dict(  # Ask in Faith
  deep="Write a mountain you are asking God to move, and date it. Write exactly what moving would look like, so there is no confusion later. Then write how much you believe it today, honestly. Future you will read this and know what God did, or did instead.",
  daily=["What did I ask for today, and what would yes look like?", "Where did doubt speak loudest?", "How long have I faced this mountain?", "Which prayer from last year has been answered?", "What will I do while I wait for the answer?", "What will I ask for again next month?", "Dear Future Me, I asked God to move..."]),
 37: dict(  # Bring in the Poor
  deep="Write a guest list for a dinner a year from today, filled only with people who cannot repay you. Leave the repayment column empty. Then write one invitation you can make this week to someone on that kind of list. Future you will tell you whether the table grew.",
  daily=["Whose company did I choose today, and why?", "What did I give today with no return expected?", "Who would be on my guest list a year from now?", "What did someone with little give me?", "What did my last open table teach me?", "Whom will I invite before the next New Moon?", "Dear Future Me, I hope our table includes..."]),
 38: dict(  # Render to Caesar
  deep="Write what you owe right now: bills, taxes, time, respect, apologies. Be specific. Then write what bears God's image in you and belongs to Him alone. Tell future you which accounts you expect settled by the end of this book, and which is never yours to settle.",
  daily=["What did I pay today?", "Which debt will I have cleared by next year?", "Whose image is on what I am chasing?", "What did I owe a year ago that is settled now?", "What belongs to God that I keep postponing?", "What do I want my accounts to say next year?", "Dear Future Me, what belongs to God in us is..."]),
 39: dict(  # Love the Lord
  deep="Heart, soul and mind. Write one sentence about where each is pointed today. Then write where you hope each will be pointed a year from now. Underneath, write one thing you can do this week to start turning them.",
  daily=["What did I love first today?", "What will I wish I had thought about more?", "When did my soul feel at home?", "What did I love more than Him today?", "What one act today was for Him alone?", "What will I give Him first tomorrow?", "Dear Future Me, I hope you love Him more than..."]),
 40: dict(  # Love Your Neighbor
  deep="Write the names of the people who live or work nearest you. Beside each, write one thing you know about their life. Where you know nothing, leave the space blank. Ask future you to fill in the blanks a year from now.",
  daily=["Whose name did I learn today?", "What do I know about my neighbors that I didn't last year?", "Who nearby will need help before next year?", "How will my neighbors remember me?", "Which neighbor did I wave at and not stop for?", "Whose door will I knock on before the Full Moon?", "Dear Future Me, the neighbor I want you to know is..."]),
 41: dict(  # Await My Return
  deep="Write what you would want Jesus to find you doing if He came back on a Tuesday afternoon. Then write what He would actually find this Tuesday. Make one change you can show future you, and date it.",
  daily=["What did I start today that I want finished?", "What have I put off for a year already?", "What would I regret leaving unsaid?", "When did I live today as if He were near?", "What will I make ready this week?", "What would I finish if I knew the hour?", "Dear Future Me, I hope He finds us..."]),
 42: dict(  # Celebrate the Lord’s Supper
  deep="Write about the last time you took the bread and the cup: the place, the people, what you were carrying. Then write what you want to remember the next time, and what you hope future you will be thankful for at that table a year from now.",
  daily=["What grace from this year do I want to remember?", "Which table this year felt holy?", "Whom will I want beside me at the table next year?", "What do I need to settle before I next take the cup?", "What broken thing became a gift later?", "What will I bring to the table next time?", "Dear Future Me, at the table I hope you remember..."]),
 43: dict(  # Watch and Pray
  deep="Write the pattern you have noticed in yourself: the hour, the mood, the place where you lose ground. Write it as a warning to future you, as plain as a sign on a road. Then write the prayer you want them to have ready when they see it coming.",
  daily=["At what hour does it usually come?", "What happened just before, this time?", "Where did I hold the line today?", "What will I do next time at the point of choosing?", "What pattern do I want broken by next year?", "What prayer will I say when it comes?", "Dear Future Me, watch out for..."]),
 44: dict(  # Feed My Sheep
  deep="List the people who depend on you now, and what each needs from you this year. Then write who will depend on you in five years. Tell future you how you hope you fed them, in plain things: meals, time, truth.",
  daily=["Who will depend on me in five years?", "What did I give someone to live on today?", "Whom did I neglect?", "Who fed me when I was young?", "How did I show that I love Him?", "What will I have given by this time next year?", "Dear Future Me, the people in our care are..."]),
 45: dict(  # Baptize My Disciples
  deep="Write the story of how your faith began, or where it stands now if it hasn't yet: the date if you know it, the place, the people. Then write a short letter to someone whose faith may begin through you, and keep it here for future you to deliver.",
  daily=["When did my faith begin, as near as I know?", "Who stood beside me then?", "Who took a first step this year?", "What does it mean to belong to Him?", "Whose first step might I see next year?", "What will belonging to Him change this year?", "Dear Future Me, I hope we stood beside..."]),
 46: dict(  # Teach Them to Obey My Commands
  deep="Of the commands in this book so far, write the one you have actually lived, with dates and examples. Then write the lesson you would teach someone else from it. Ask future you whom they ended up teaching, and whether they still keep it.",
  daily=["Which command from this book is still with me?", "What did I model today that someone may copy?", "Who taught me something I still use?", "What do I want to have taught by next year?", "What would I tell myself on the first page?", "Whom will I teach before the next New Moon?", "Dear Future Me, the command we learned to live is..."]),
 47: dict(  # Receive God’s Power
  deep="Write what you are waiting for and how long you have waited. Then write what you have been trying to make happen on your own strength. Tell future you what you hope God gave that you could never have built yourself.",
  daily=["What did I try to force today?", "How long have I been waiting, honestly?", "When did help come late, but in time?", "What did waiting teach me this year?", "What did God give that I never could have built?", "What will I leave in His hands tomorrow?", "Dear Future Me, while we waited, God..."]),
 48: dict(  # Make Disciples
  deep="This is the last command in the book. Read your first letter again. Beside it, write what has changed and what has not, without crossing anything out: the old entry stays, and the new one stands next to it. Then write to the person you will be a year from today.",
  daily=["Who is closer to Jesus because of me?", "Who brought me closer?", "What did I learn this year that I want to keep?", "Which letter in this book surprised me most?", "Whom do I want to walk with next year?", "What will I carry into next year?", "Dear Future Me, a year from today I hope..."]),
}

# Second question on each midpoint panel: tied to the command just lived with, in the voice of the phase.
# Waxing crescent (after stations 1, 5, 9 …) = beginning · waxing gibbous = building ·
# waning gibbous (after the Full Moon) = gratitude · waning crescent (the moon going dark) = release.
MIDPOINT = {
 1: "Since the New Moon, what is the first evidence that the turn is real? Write it down with the date, so future you has proof.",
 2: "Since the First Quarter, read your three predictions again. Which already looks different from what you wrote?",
 3: "Add one more gladness to the record since the Full Moon. Give thanks for it before it fades.",
 4: "As the moon goes dark, which work do you want still lit in ten years, and which can you let go?",
 5: "Since the New Moon, read the reason you gave yourself. Does it still hold up on the page?",
 6: "Since the First Quarter, has the break moved? Write where it stands today, even if nothing changed.",
 7: "Since the Full Moon, what have you gained from what you cut off? Give thanks, and write the date.",
 8: "Before the New Moon, check your promise. Kept or broken, write what happened, and let the record stay true.",
 9: "Since the New Moon, what did you give freely, and what did you count? Write both.",
 10: "Since the First Quarter, which story about them still holds: the three sentences, or the other one?",
 11: "Since the Full Moon, what has become a little more whole? Give thanks for what God is finishing.",
 12: "As the moon empties, is your hidden practice still kept? Write only yes or no, and the date.",
 13: "Since the New Moon, which list has grown: what you kept, or what you gave?",
 14: "Since the First Quarter, which calendar did you actually live? Write one day of it.",
 15: "Since the Full Moon, has any evidence come? Give thanks for anything that softened your verdict.",
 16: "As this moon closes, who has earned your trust, and whom are you ready to stop telling?",
 17: "Since the New Moon, write what has come under each of your three requests, even if it is nothing yet.",
 18: "Since the First Quarter, did you do the thing for them? Write what happened, and who is next.",
 19: "Since the Full Moon, what has the narrow way given back? Write your thanks with the date.",
 20: "Before the New Moon, whose fruit is clearest now? Which voice will you leave behind?",
 21: "Since the New Moon, has anyone been sent? Write whether it was you.",
 22: "Since the First Quarter, did your line hold among the wolves? Write where it was tested.",
 23: "Since the Full Moon, has the fear come true, shrunk or changed? Thank Him for what you know now.",
 24: "As the moon goes dark, write the sentence you have been hearing again. Has it changed?",
 25: "Since the New Moon, what have you set down, and what are you learning to carry with Him?",
 26: "Since the First Quarter, what have you done to honor them? What do you hope will be said of you?",
 27: "Since the Full Moon, what good thing has spread in you instead? Give thanks for it.",
 28: "As the moon empties, what are you no longer defending? Write the day you noticed.",
 29: "Since the New Moon, what detail about them did you nearly forget? Write it here for keeping.",
 30: "Since the First Quarter, did you go to them? Write whether it happened, and what you said.",
 31: "Since the Full Moon, list what you have enough of. Thank God for it, and date the list.",
 32: "As this moon closes, read the receipt marked forgiven. Do you still mean it? Write what is true.",
 33: "Since the New Moon, what has the promise you renewed begun to build?",
 34: "Since the First Quarter, which job description did you live more of? Write one example.",
 35: "Since the Full Moon, give thanks for one prayer in the room you cleared. Has it stayed clear?",
 36: "As the moon goes dark, has the mountain moved at all? Write how much you believe today.",
 37: "Since the New Moon, who has come to your table? Who is still on the list?",
 38: "Since the First Quarter, which account have you settled, and which still waits?",
 39: "Since the Full Moon, give thanks for one way your heart, soul or mind turned toward Him.",
 40: "Before the New Moon, which blank beside a neighbor's name can you now fill in?",
 41: "Since the New Moon, what have you made ready? What are you still putting off?",
 42: "Since the First Quarter, where have you remembered Him at ordinary tables?",
 43: "Since the Full Moon, give thanks for one hour you watched well. What did you see coming?",
 44: "As the moon closes, whom did you feed? Write their names for future you.",
 45: "Since the New Moon, did you deliver the letter or keep it? Write what happened to it.",
 46: "Since the First Quarter, what have you passed on, and to whom?",
 47: "Since the Full Moon, give thanks for strength you did not make. What are you still waiting for?",
 48: "At the last dark of the year, write one sentence for whoever opens this book next.",
}
assert sorted(MIDPOINT) == list(range(1, 49))
