import { NestFactory } from '@nestjs/core';
import {
  randEmail,
  randFirstName,
  randJobTitle,
  randLastName,
  randNumber,
  randSkill,
  randUserName,
} from '@ngneat/falso';
import { AppModule } from '../app.module.js';
import { CvService } from '../cv/cv.service.js';
import { SkillService } from '../skill/skill.service.js';
import { Role } from '../user/enums/role.enum.js';
import { UserService } from '../user/user.service.js';

const SKILLS_COUNT = 10;
const USERS_COUNT = 5;
const CVS_PER_USER = 2;
const SKILLS_PER_CV = 3;
/** Mot de passe des users générés, pour pouvoir se connecter avec. */
const SEED_PASSWORD = 'password123';
const ADMIN = {
  username: 'admin',
  email: 'admin@mail.com',
  password: 'admin123',
};

/** Tire `count` éléments distincts au hasard dans `items`. */
function pickRandom<T>(items: T[], count: number): T[] {
  return [...items].sort(() => Math.random() - 0.5).slice(0, count);
}

/**
 * Application Nest « standalone » : pas de serveur HTTP, uniquement le
 * conteneur IoC, ce qui permet de réutiliser nos services pour remplir la base.
 */
async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const skillService = app.get(SkillService);
  const userService = app.get(UserService);
  const cvService = app.get(CvService);

  // Skills : la désignation est unique, on ne garde que les nouvelles.
  const existing = new Set(
    (await skillService.findAll()).map((skill) => skill.designation),
  );
  const designations = [...new Set(randSkill({ length: SKILLS_COUNT * 2 }))]
    .filter((designation) => !existing.has(designation))
    .slice(0, SKILLS_COUNT);
  for (const designation of designations) {
    await skillService.create({ designation });
  }
  const skillIds = (await skillService.findAll()).map((skill) => skill.id);

  // Un admin pour tester les routes protégées par RolesGuard.
  if (!(await userService.findByIdentifierWithPassword(ADMIN.username))) {
    const admin = await userService.create(ADMIN);
    await userService.update(admin.id, { role: Role.ADMIN });
  }

  for (let i = 0; i < USERS_COUNT; i++) {
    const firstname = randFirstName();
    const name = randLastName();
    const user = await userService.create({
      username: randUserName({ firstName: firstname, lastName: name }),
      email: randEmail(),
      password: SEED_PASSWORD,
    });

    for (let j = 0; j < CVS_PER_USER; j++) {
      await cvService.createFor(
        {
          name,
          firstname,
          age: randNumber({ min: 18, max: 65 }),
          cin: String(randNumber({ min: 10_000_000, max: 99_999_999 })),
          job: randJobTitle(),
          path: `uploads/cv-${user.id}-${j + 1}.png`,
          skillIds: pickRandom(skillIds, SKILLS_PER_CV),
        },
        user,
      );
    }
  }

  console.log(
    `Seed terminé : ${designations.length} skills, ${USERS_COUNT} users, ${
      USERS_COUNT * CVS_PER_USER
    } cvs ajoutés.`,
  );
  console.log(
    `Connexion : ${ADMIN.username} / ${ADMIN.password} (admin), users générés / ${SEED_PASSWORD}.`,
  );
  await app.close();
}

await bootstrap();
