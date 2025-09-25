import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clear existing data (in development only)
  if (process.env.NODE_ENV === 'development') {
    console.log('🧹 Clearing existing data...');
    await prisma.auditLog.deleteMany();
    await prisma.satisfactionSurvey.deleteMany();
    await prisma.loyaltyPointLedger.deleteMany();
    await prisma.customerClubMembership.deleteMany();
    await prisma.birthdayJobLog.deleteMany();
    await prisma.socialPost.deleteMany();
    await prisma.notification.deleteMany();
    await prisma.campaign.deleteMany();
    await prisma.returnMessageRule.deleteMany();
    await prisma.voucher.deleteMany();
    await prisma.commission.deleteMany();
    await prisma.payment.deleteMany();
    await prisma.tabItem.deleteMany();
    await prisma.tab.deleteMany();
    await prisma.appointment.deleteMany();
    await prisma.waitlist.deleteMany();
    await prisma.inventoryMovement.deleteMany();
    await prisma.inventoryProduct.deleteMany();
    await prisma.servicePackageItem.deleteMany();
    await prisma.servicePackage.deleteMany();
    await prisma.service.deleteMany();
    await prisma.professional.deleteMany();
    await prisma.user.deleteMany();
    await prisma.location.deleteMany();
    await prisma.organization.deleteMany();
  }

  // Create demo organization
  const demoOrg = await prisma.organization.create({
    data: {
      id: 'demo-org-id',
      name: 'Barbearia Demo',
      slug: 'barbearia-demo',
      plan: 'premium',
      settings: {
        timezone: 'America/Sao_Paulo',
        currency: 'BRL',
        language: 'pt-BR',
        booking: {
          advanceDays: 30,
          allowSameDayBooking: true,
          defaultReminderMinutes: 60,
        },
        notifications: {
          email: {
            enabled: true,
            templates: {
              appointment_reminder: {
                subject: 'Lembrete: {{customer_name}}, você tem um agendamento amanhã!',
                body: 'Olá {{customer_name}}, lembrando que você tem um agendamento para {{service_name}} amanhã às {{start_time}} com {{professional_name}}.',
              },
            },
          },
          sms: {
            enabled: true,
          },
          push: {
            enabled: true,
          },
        },
      },
      logoUrl: 'https://via.placeholder.com/200x200?text=Logo',
      website: 'https://barbeariademo.com.br',
      description: 'Barbearia de demonstração do sistema AppBarber',
    },
  });

  // Create demo location
  const demoLocation = await prisma.location.create({
    data: {
      organizationId: demoOrg.id,
      name: 'Unidade Centro',
      address: 'Rua das Flores, 123',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01234-567',
      country: 'BR',
      phone: '(11) 1234-5678',
      email: 'centro@barbeariademo.com.br',
      openingHours: {
        monday: { open: '09:00', close: '18:00' },
        tuesday: { open: '09:00', close: '18:00' },
        wednesday: { open: '09:00', close: '18:00' },
        thursday: { open: '09:00', close: '18:00' },
        friday: { open: '09:00', close: '18:00' },
        saturday: { open: '08:00', close: '17:00' },
        sunday: { closed: true },
      },
      timezone: 'America/Sao_Paulo',
    },
  });

  // Create admin user
  const adminPassword = await argon2.hash('admin123');
  const adminUser = await prisma.user.create({
    data: {
      organizationId: demoOrg.id,
      role: 'admin',
      name: 'Administrador Demo',
      email: 'admin@demo.com',
      phone: '(11) 99999-0000',
      hashedPassword: adminPassword,
      avatar: 'https://via.placeholder.com/150x150?text=Admin',
      marketingOptIn: true,
      birthday: new Date('1985-05-15'),
      emailVerified: true,
      phoneVerified: true,
    },
  });

  // Create professional users
  const professional1User = await prisma.user.create({
    data: {
      organizationId: demoOrg.id,
      role: 'professional',
      name: 'João Silva',
      email: 'joao@demo.com',
      phone: '(11) 99999-0001',
      hashedPassword: await argon2.hash('prof123'),
      avatar: 'https://via.placeholder.com/150x150?text=João',
      marketingOptIn: false,
      birthday: new Date('1990-03-20'),
      emailVerified: true,
    },
  });

  const professional2User = await prisma.user.create({
    data: {
      organizationId: demoOrg.id,
      role: 'professional',
      name: 'Pedro Santos',
      email: 'pedro@demo.com',
      phone: '(11) 99999-0002',
      hashedPassword: await argon2.hash('prof123'),
      avatar: 'https://via.placeholder.com/150x150?text=Pedro',
      marketingOptIn: true,
      birthday: new Date('1988-11-10'),
      emailVerified: true,
    },
  });

  // Create professional records
  const professional1 = await prisma.professional.create({
    data: {
      userId: professional1User.id,
      locationId: demoLocation.id,
      bio: 'Barbeiro especialista em cortes modernos e beard styling. 15 anos de experiência.',
      specialties: ['Corte Moderno', 'Barba', 'Bigode', 'Sobrancelha'],
      commissionRules: {
        services: { default: 0.4 }, // 40% de comissão
        products: { default: 0.2 }, // 20% de comissão
      },
      workingHours: {
        monday: { open: '09:00', close: '18:00' },
        tuesday: { open: '09:00', close: '18:00' },
        wednesday: { open: '09:00', close: '18:00' },
        thursday: { open: '09:00', close: '18:00' },
        friday: { open: '09:00', close: '18:00' },
        saturday: { open: '08:00', close: '16:00' },
        sunday: { off: true },
      },
      breaks: [
        { start: '12:00', end: '13:00', label: 'Almoço' },
      ],
      averageRating: 4.8,
      totalReviews: 127,
    },
  });

  const professional2 = await prisma.professional.create({
    data: {
      userId: professional2User.id,
      locationId: demoLocation.id,
      bio: 'Especialista em cortes clássicos e tratamentos capilares. Formado pela escola XYZ.',
      specialties: ['Corte Clássico', 'Degradê', 'Tratamento Capilar', 'Corte Infantil'],
      commissionRules: {
        services: { default: 0.45 }, // 45% de comissão
        products: { default: 0.25 }, // 25% de comissão
      },
      workingHours: {
        monday: { open: '10:00', close: '19:00' },
        tuesday: { open: '10:00', close: '19:00' },
        wednesday: { open: '10:00', close: '19:00' },
        thursday: { open: '10:00', close: '19:00' },
        friday: { open: '10:00', close: '19:00' },
        saturday: { open: '09:00', close: '17:00' },
        sunday: { off: true },
      },
      breaks: [
        { start: '12:30', end: '13:30', label: 'Almoço' },
      ],
      averageRating: 4.6,
      totalReviews: 89,
    },
  });

  // Create services
  const services = await Promise.all([
    prisma.service.create({
      data: {
        organizationId: demoOrg.id,
        name: 'Corte Masculino',
        description: 'Corte de cabelo masculino tradicional ou moderno',
        durationMinutes: 30,
        price: 35.00,
        category: 'Cabelo',
        color: '#3B82F6',
        bufferMinutes: 5,
      },
    }),
    prisma.service.create({
      data: {
        organizationId: demoOrg.id,
        name: 'Barba Completa',
        description: 'Aparar, modelar e finalizar a barba',
        durationMinutes: 20,
        price: 25.00,
        category: 'Barba',
        color: '#EF4444',
        bufferMinutes: 5,
      },
    }),
    prisma.service.create({
      data: {
        organizationId: demoOrg.id,
        name: 'Corte + Barba',
        description: 'Serviço completo de corte e barba',
        durationMinutes: 45,
        price: 55.00,
        category: 'Combo',
        color: '#10B981',
        bufferMinutes: 10,
      },
    }),
    prisma.service.create({
      data: {
        organizationId: demoOrg.id,
        name: 'Sobrancelha',
        description: 'Design e aparar sobrancelha masculina',
        durationMinutes: 15,
        price: 15.00,
        category: 'Estética',
        color: '#F59E0B',
        bufferMinutes: 5,
      },
    }),
    prisma.service.create({
      data: {
        organizationId: demoOrg.id,
        name: 'Corte Infantil',
        description: 'Corte especial para crianças até 12 anos',
        durationMinutes: 25,
        price: 28.00,
        category: 'Infantil',
        color: '#8B5CF6',
        bufferMinutes: 5,
      },
    }),
  ]);

  // Create service packages
  const packageCombo = await prisma.servicePackage.create({
    data: {
      organizationId: demoOrg.id,
      name: 'Pacote Mensal VIP',
      description: '2 cortes + 2 barbas por mês com desconto especial',
      price: 100.00,
      validityDays: 30,
    },
  });

  await Promise.all([
    prisma.servicePackageItem.create({
      data: {
        servicePackageId: packageCombo.id,
        serviceId: services[0].id, // Corte Masculino
        quantity: 2,
      },
    }),
    prisma.servicePackageItem.create({
      data: {
        servicePackageId: packageCombo.id,
        serviceId: services[1].id, // Barba Completa
        quantity: 2,
      },
    }),
  ]);

  // Create inventory products
  const inventoryProducts = await Promise.all([
    prisma.inventoryProduct.create({
      data: {
        organizationId: demoOrg.id,
        name: 'Shampoo Premium',
        description: 'Shampoo para cabelos masculinos',
        sku: 'SH001',
        category: 'Higiene',
        costPrice: 15.00,
        sellingPrice: 35.00,
        currentStock: 50,
        minThreshold: 10,
      },
    }),
    prisma.inventoryProduct.create({
      data: {
        organizationId: demoOrg.id,
        name: 'Pomada Modeladora',
        description: 'Pomada para modelar e fixar o cabelo',
        sku: 'PM001',
        category: 'Styling',
        costPrice: 8.00,
        sellingPrice: 22.00,
        currentStock: 30,
        minThreshold: 5,
      },
    }),
    prisma.inventoryProduct.create({
      data: {
        organizationId: demoOrg.id,
        name: 'Óleo para Barba',
        description: 'Óleo hidratante e modelador para barba',
        sku: 'OB001',
        category: 'Barba',
        costPrice: 12.00,
        sellingPrice: 28.00,
        currentStock: 25,
        minThreshold: 8,
      },
    }),
  ]);

  // Create some customer users
  const customers = await Promise.all(
    Array.from({ length: 10 }, async (_, i) => {
      return prisma.user.create({
        data: {
          organizationId: demoOrg.id,
          role: 'customer',
          name: faker.person.fullName(),
          email: faker.internet.email(),
          phone: faker.phone.number('(11) 9####-####'),
          hashedPassword: await argon2.hash('customer123'),
          avatar: `https://via.placeholder.com/150x150?text=C${i + 1}`,
          marketingOptIn: faker.datatype.boolean(),
          birthday: faker.date.birthdate({ min: 18, max: 65, mode: 'age' }),
          emailVerified: true,
        },
      });
    })
  );

  // Create some future appointments
  const today = new Date();
  const appointments = [];

  for (let i = 1; i <= 20; i++) {
    const appointmentDate = new Date(today);
    appointmentDate.setDate(today.getDate() + Math.floor(Math.random() * 14)); // Next 14 days
    appointmentDate.setHours(9 + Math.floor(Math.random() * 9)); // 9h-17h
    appointmentDate.setMinutes(0);

    const service = services[Math.floor(Math.random() * services.length)];
    const professional = Math.random() > 0.5 ? professional1 : professional2;
    const customer = customers[Math.floor(Math.random() * customers.length)];

    const endTime = new Date(appointmentDate);
    endTime.setMinutes(endTime.getMinutes() + service.durationMinutes);

    const appointment = await prisma.appointment.create({
      data: {
        organizationId: demoOrg.id,
        locationId: demoLocation.id,
        professionalId: professional.id,
        customerId: customer.id,
        serviceId: service.id,
        startsAt: appointmentDate,
        endsAt: endTime,
        status: ['booked', 'confirmed'][Math.floor(Math.random() * 2)] as any,
        source: ['web', 'app', 'admin'][Math.floor(Math.random() * 3)] as any,
        notes: Math.random() > 0.7 ? 'Cliente preferencial, atendimento especial' : null,
      },
    });

    appointments.push(appointment);
  }

  // Create some completed appointments with tabs
  for (let i = 0; i < 5; i++) {
    const completedDate = new Date(today);
    completedDate.setDate(today.getDate() - Math.floor(Math.random() * 30)); // Last 30 days
    completedDate.setHours(10 + Math.floor(Math.random() * 8));
    completedDate.setMinutes(0);

    const service = services[Math.floor(Math.random() * services.length)];
    const professional = Math.random() > 0.5 ? professional1 : professional2;
    const customer = customers[Math.floor(Math.random() * customers.length)];

    const endTime = new Date(completedDate);
    endTime.setMinutes(endTime.getMinutes() + service.durationMinutes);

    const appointment = await prisma.appointment.create({
      data: {
        organizationId: demoOrg.id,
        locationId: demoLocation.id,
        professionalId: professional.id,
        customerId: customer.id,
        serviceId: service.id,
        startsAt: completedDate,
        endsAt: endTime,
        status: 'completed',
        source: 'admin',
      },
    });

    // Create tab for this appointment
    const subtotal = parseFloat(service.price.toString());
    const discounts = Math.random() > 0.8 ? subtotal * 0.1 : 0; // 10% discount sometimes
    const total = subtotal - discounts;

    const tab = await prisma.tab.create({
      data: {
        organizationId: demoOrg.id,
        appointmentId: appointment.id,
        customerId: customer.id,
        subtotal,
        discounts,
        total,
        status: 'paid',
      },
    });

    // Add service item to tab
    await prisma.tabItem.create({
      data: {
        tabId: tab.id,
        type: 'service',
        serviceId: service.id,
        quantity: 1,
        unitPrice: subtotal,
        discount: discounts,
        total: subtotal - discounts,
      },
    });

    // Sometimes add a product
    if (Math.random() > 0.6) {
      const product = inventoryProducts[Math.floor(Math.random() * inventoryProducts.length)];
      const productPrice = parseFloat(product.sellingPrice.toString());

      await prisma.tabItem.create({
        data: {
          tabId: tab.id,
          type: 'product',
          productId: product.id,
          quantity: 1,
          unitPrice: productPrice,
          discount: 0,
          total: productPrice,
        },
      });

      // Update tab total
      await prisma.tab.update({
        where: { id: tab.id },
        data: {
          subtotal: subtotal + productPrice,
          total: total + productPrice,
        },
      });
    }

    // Create payment
    await prisma.payment.create({
      data: {
        organizationId: demoOrg.id,
        tabId: tab.id,
        method: ['cash', 'card', 'pix'][Math.floor(Math.random() * 3)] as any,
        amount: total,
        status: 'completed',
        paidAt: completedDate,
      },
    });

    // Create commission
    const commissionRate = parseFloat(professional.commissionRules.toString().match(/\d+\.?\d*/)?.[0] || '0.4');
    await prisma.commission.create({
      data: {
        organizationId: demoOrg.id,
        professionalId: professional.id,
        tabId: tab.id,
        amount: total * commissionRate,
        rulesSnapshot: professional.commissionRules,
        settledAt: completedDate,
      },
    });
  }

  // Create some return message rules
  await Promise.all([
    prisma.returnMessageRule.create({
      data: {
        organizationId: demoOrg.id,
        serviceId: services[0].id, // Corte Masculino
        daysAfter: 30,
        channel: 'push',
        template: 'return_reminder_haircut',
      },
    }),
    prisma.returnMessageRule.create({
      data: {
        organizationId: demoOrg.id,
        serviceId: services[1].id, // Barba Completa
        daysAfter: 15,
        channel: 'sms',
        template: 'return_reminder_beard',
      },
    }),
  ]);

  // Create loyalty points for customers
  for (const customer of customers.slice(0, 5)) {
    let balance = 0;
    for (let i = 0; i < Math.floor(Math.random() * 5) + 1; i++) {
      const points = Math.floor(Math.random() * 100) + 20;
      balance += points;

      await prisma.loyaltyPointLedger.create({
        data: {
          organizationId: demoOrg.id,
          customerId: customer.id,
          delta: points,
          reason: 'service_purchase',
          balanceAfter: balance,
        },
      });
    }
  }

  // Create club memberships for some customers
  const clubTiers = ['bronze', 'silver', 'gold', 'platinum'];
  for (const customer of customers.slice(0, 3)) {
    await prisma.customerClubMembership.create({
      data: {
        organizationId: demoOrg.id,
        customerId: customer.id,
        tier: clubTiers[Math.floor(Math.random() * clubTiers.length)],
        discountRules: {
          services: 0.1, // 10% discount
          products: 0.05, // 5% discount
        },
      },
    });
  }

  console.log('✅ Seeding completed successfully!');
  console.log('\n📊 Created:');
  console.log(`• 1 Organization: ${demoOrg.name}`);
  console.log(`• 1 Location: ${demoLocation.name}`);
  console.log(`• 1 Admin user: admin@demo.com (password: admin123)`);
  console.log(`• 2 Professional users (password: prof123)`);
  console.log(`• ${customers.length} Customer users (password: customer123)`);
  console.log(`• ${services.length} Services`);
  console.log(`• 1 Service package`);
  console.log(`• ${inventoryProducts.length} Inventory products`);
  console.log(`• ${appointments.length + 5} Appointments (including completed ones)`);
  console.log(`• Multiple tabs, payments, and commissions`);
  console.log(`• Loyalty points and club memberships`);
  console.log('\n🚀 You can now start the application!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });